const express = require('express');
const router = express.Router();

let projects = [];
let idCounter = 1;

// GET /api/v1/projects - Get all projects
router.get('/', (req, res) => {
  const { organizationId, teamId, status } = req.query;
  let result = projects;
  if (organizationId) result = result.filter(p => p.organizationId === organizationId);
  if (teamId) result = result.filter(p => p.teamId === teamId);
  if (status) result = result.filter(p => p.status === status);
  res.json({ success: true, data: result });
});

// GET /api/v1/projects/:id - Get one project
router.get('/:id', (req, res) => {
  const project = projects.find(p => p.id === req.params.id);
  if (!project) {
    return res.status(404).json({ success: false, error: 'Project not found' });
  }
  res.json({ success: true, data: project });
});

// POST /api/v1/projects - Create project
router.post('/', (req, res) => {
  const { organizationId, teamId, name, description } = req.body;

  if (!organizationId || !name) {
    return res.status(400).json({ success: false, error: 'organizationId and name are required' });
  }

  const newProject = {
    id: String(idCounter++),
    organizationId,
    teamId: teamId || null,
    name,
    description: description || '',
    status: 'active',
    createdAt: new Date().toISOString()
  };

  projects.push(newProject);
  res.status(201).json({ success: true, data: newProject });
});

// PUT /api/v1/projects/:id - Update project
router.put('/:id', (req, res) => {
  const project = projects.find(p => p.id === req.params.id);
  if (!project) {
    return res.status(404).json({ success: false, error: 'Project not found' });
  }
  if (req.body.name) project.name = req.body.name;
  if (req.body.description !== undefined) project.description = req.body.description;
  if (req.body.status) project.status = req.body.status;
  res.json({ success: true, data: project });
});

// DELETE /api/v1/projects/:id - Delete project
router.delete('/:id', (req, res) => {
  const index = projects.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Project not found' });
  }
  projects.splice(index, 1);
  res.json({ success: true, message: 'Project deleted' });
});

module.exports = router;