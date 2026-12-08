const express = require('express');
const router = express.Router();

let activities = [];
let idCounter = 1;

// GET /api/v1/activity - Get activity feed
router.get('/', (req, res) => {
  const { projectId, organizationId } = req.query;
  let result = activities;
  if (projectId) result = result.filter(a => a.projectId === projectId);
  if (organizationId) result = result.filter(a => a.organizationId === organizationId);
  res.json({ success: true, data: result });
});

// POST /api/v1/activity - Create activity log
router.post('/', (req, res) => {
  const { projectId, organizationId, actorId, action, entityType, entityId } = req.body;

  if (!actorId || !action) {
    return res.status(400).json({ success: false, error: 'actorId and action are required' });
  }

  const newActivity = {
    id: String(idCounter++),
    projectId: projectId || null,
    organizationId: organizationId || null,
    actorId,
    action,
    entityType: entityType || null,
    entityId: entityId || null,
    createdAt: new Date().toISOString()
  };

  activities.push(newActivity);
  res.status(201).json({ success: true, data: newActivity });
});

module.exports = router;