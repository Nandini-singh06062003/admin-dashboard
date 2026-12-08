const express = require('express');
const router = express.Router();

let milestones = [];
let idCounter = 1;

// GET /api/v1/milestones - Get all milestones
router.get('/', (req, res) => {
  const { projectId } = req.query;
  let result = milestones;
  if (projectId) result = result.filter(m => m.projectId === projectId);
  res.json({ success: true, data: result });
});

// GET /api/v1/milestones/:id - Get one milestone
router.get('/:id', (req, res) => {
  const milestone = milestones.find(m => m.id === req.params.id);
  if (!milestone) {
    return res.status(404).json({ success: false, error: 'Milestone not found' });
  }
  res.json({ success: true, data: milestone });
});

// POST /api/v1/milestones - Create milestone
router.post('/', (req, res) => {
  const { projectId, title, dueDate } = req.body;

  if (!projectId || !title) {
    return res.status(400).json({ success: false, error: 'projectId and title are required' });
  }

  const newMilestone = {
    id: String(idCounter++),
    projectId,
    title,
    dueDate: dueDate || null,
    status: 'open',
    createdAt: new Date().toISOString()
  };

  milestones.push(newMilestone);
  res.status(201).json({ success: true, data: newMilestone });
});

// PUT /api/v1/milestones/:id - Update milestone
router.put('/:id', (req, res) => {
  const milestone = milestones.find(m => m.id === req.params.id);
  if (!milestone) {
    return res.status(404).json({ success: false, error: 'Milestone not found' });
  }
  if (req.body.title) milestone.title = req.body.title;
  if (req.body.dueDate) milestone.dueDate = req.body.dueDate;
  if (req.body.status) milestone.status = req.body.status;
  res.json({ success: true, data: milestone });
});

// DELETE /api/v1/milestones/:id - Delete milestone
router.delete('/:id', (req, res) => {
  const index = milestones.findIndex(m => m.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Milestone not found' });
  }
  milestones.splice(index, 1);
  res.json({ success: true, message: 'Milestone deleted' });
});

module.exports = router;