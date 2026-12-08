const express = require('express');
const router = express.Router();

let teams = [];
let idCounter = 1;

// GET /api/v1/teams - Get all teams
router.get('/', (req, res) => {
  const { organizationId } = req.query;
  let result = teams;
  if (organizationId) {
    result = teams.filter(t => t.organizationId === organizationId);
  }
  res.json({ success: true, data: result });
});

// GET /api/v1/teams/:id - Get one team
router.get('/:id', (req, res) => {
  const team = teams.find(t => t.id === req.params.id);
  if (!team) {
    return res.status(404).json({ success: false, error: 'Team not found' });
  }
  res.json({ success: true, data: team });
});

// POST /api/v1/teams - Create team
router.post('/', (req, res) => {
  const { organizationId, name } = req.body;

  if (!organizationId || !name) {
    return res.status(400).json({ success: false, error: 'organizationId and name are required' });
  }

  const newTeam = {
    id: String(idCounter++),
    organizationId,
    name,
    members: [],
    createdAt: new Date().toISOString()
  };

  teams.push(newTeam);
  res.status(201).json({ success: true, data: newTeam });
});

// PUT /api/v1/teams/:id - Update team
router.put('/:id', (req, res) => {
  const team = teams.find(t => t.id === req.params.id);
  if (!team) {
    return res.status(404).json({ success: false, error: 'Team not found' });
  }
  if (req.body.name) team.name = req.body.name;
  res.json({ success: true, data: team });
});

// DELETE /api/v1/teams/:id - Delete team
router.delete('/:id', (req, res) => {
  const index = teams.findIndex(t => t.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Team not found' });
  }
  teams.splice(index, 1);
  res.json({ success: true, message: 'Team deleted' });
});

module.exports = router;