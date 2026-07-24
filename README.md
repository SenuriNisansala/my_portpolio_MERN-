# Personal Portfolio Website (MERN)

A personal portfolio built with MongoDB, Express, React (Vite) and Node.js,
matching the ICT 2022 Practical Guide 09 brief:

- **Home** — intro / hero
- **About** — bio, education, skills, contact
- **Projects** — cards pulled live from MongoDB
- **Admin** — password-gated page to add, edit, and delete projects

## Project structure

```
portfolio-mern/
├── client/     # React (Vite) frontend
└── server/     # Express + MongoDB (Mongoose) API
```

## 1. Run the backend

```bash
cd server
npm install
cp .env.example .env      # then edit .env with your MongoDB URI
npm run dev                # starts on http://localhost:5000
```

You need a MongoDB connection string in `.env` (`MONGO_URI`). Easiest option:
create a free cluster at MongoDB Atlas, add a database user, allow access
from anywhere (0.0.0.0/0) for development, and copy the connection string.

Set `ADMIN_PASSWORD` in `.env` to whatever password should unlock the Admin
page — this is a simple shared-password gate, not full authentication, which
is enough for this assignment.

## 2. Run the frontend

```bash
cd client
npm install
cp .env.example .env      # VITE_API_URL should point at your API
npm run dev                 # starts on http://localhost:5173
```

Open http://localhost:5173, go to **Admin**, log in with your
`ADMIN_PASSWORD`, and add a few projects. They'll immediately show up on the
**Projects** page because both pages read from the same MongoDB collection.

## 3. Deploying

### Option A — split hosting (recommended)

The frontend is a static site (Vite build) and the backend needs a Node
process, so they're usually hosted separately:

- **Backend** → Render, Railway, or Cyclic (any host that runs Node + lets
  you set environment variables). Set `MONGO_URI`, `ADMIN_PASSWORD`, and
  `CLIENT_ORIGIN` (your deployed frontend URL) there.
- **Frontend** → GitHub Pages, Netlify, or Vercel.
  - Build command: `npm run build` (inside `client/`)
  - Output directory: `client/dist`
  - Set `VITE_API_URL` to your deployed backend's `/api` URL as an
    environment variable on the host.

### GitHub Pages specifically

1. Push this repo to GitHub.
2. In `client/vite.config.js`, set `base: '/<your-repo-name>/'`.
3. From `client/`, run `npm run build`, then deploy the `dist/` folder to
   the `gh-pages` branch (e.g. using the `gh-pages` npm package or GitHub
   Actions).
4. Enable GitHub Pages in the repo settings, pointing at that branch.

Remember GitHub Pages only serves static files — you still need the backend
deployed somewhere like Render, with `VITE_API_URL` in the client build
pointing at it.

## API reference

| Method | Route              | Description          |
|--------|--------------------|-----------------------|
| GET    | `/api/projects`     | List all projects     |
| GET    | `/api/projects/:id` | Get one project       |
| POST   | `/api/projects`     | Create a project      |
| PUT    | `/api/projects/:id` | Update a project      |
| DELETE | `/api/projects/:id` | Delete a project      |
| GET    | `/api/admin/check`  | Verify admin password |

## Notes

- Update the placeholder name, bio, education, skills, and contact details
  in `client/src/pages/Home.jsx` and `client/src/pages/About.jsx` with your
  own information.
- Swap the avatar placeholder in `Home.jsx` for a real photo when ready.
