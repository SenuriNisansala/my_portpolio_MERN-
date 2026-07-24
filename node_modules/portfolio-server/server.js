require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const projectRoutes = require('./routes/projects');

const app = express();

// --- middleware ---
app.use(express.json());

const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim());

app.use(
  cors({
    origin: allowedOrigins,
  })
);

// --- routes ---
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.get('/api/admin/check', (req, res) => {
  // Very simple shared-password check for the Admin page.
  // NOT real authentication — fine for a student project, not for production.
  const { password } = req.query;
  res.json({ valid: password === process.env.ADMIN_PASSWORD });
});

app.use('/api/projects', projectRoutes);

// --- start ---
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
});
