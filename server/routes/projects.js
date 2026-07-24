const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// Small helper: turn "React, MongoDB, Express" into ["React","MongoDB","Express"]
function toTechArray(input) {
  if (Array.isArray(input)) return input.map((t) => t.trim()).filter(Boolean);
  if (typeof input === 'string') {
    return input.split(',').map((t) => t.trim()).filter(Boolean);
  }
  return [];
}

// GET /api/projects -> list all projects, newest first
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch projects', error: err.message });
  }
});

// GET /api/projects/:id -> single project
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch project', error: err.message });
  }
});

// POST /api/projects -> create a new project
router.post('/', async (req, res) => {
  try {
    const { title, description, technologies, link } = req.body;
    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }
    const project = await Project.create({
      title,
      description,
      technologies: toTechArray(technologies),
      link: link || '',
    });
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ message: 'Failed to create project', error: err.message });
  }
});

// PUT /api/projects/:id -> update an existing project
router.put('/:id', async (req, res) => {
  try {
    const { title, description, technologies, link } = req.body;
    const updated = await Project.findByIdAndUpdate(
      req.params.id,
      {
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(technologies !== undefined && { technologies: toTechArray(technologies) }),
        ...(link !== undefined && { link }),
      },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Project not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: 'Failed to update project', error: err.message });
  }
});

// DELETE /api/projects/:id -> remove a project
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Project not found' });
    res.json({ message: 'Project deleted', id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete project', error: err.message });
  }
});

module.exports = router;
