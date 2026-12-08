const express = require('express');
const router = express.Router();

let invitations = [];
let idCounter = 1;

// GET /api/v1/invitations - Get all invitations
router.get('/', (req, res) => {
  res.json({ success: true, data: invitations });
});

// GET /api/v1/invitations/:id - Get one invitation
router.get('/:id', (req, res) => {
  const invite = invitations.find(i => i.id === req.params.id);
  if (!invite) {
    return res.status(404).json({ success: false, error: 'Invitation not found' });
  }
  res.json({ success: true, data: invite });
});

// POST /api/v1/invitations - Create invitation
router.post('/', (req, res) => {
  const { organizationId, email, role } = req.body;

  if (!organizationId || !email) {
    return res.status(400).json({ success: false, error: 'organizationId and email are required' });
  }

  const newInvite = {
    id: String(idCounter++),
    organizationId,
    email,
    role: role || 'member',
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  invitations.push(newInvite);
  res.status(201).json({ success: true, data: newInvite });
});

// PUT /api/v1/invitations/:id/accept - Accept invitation
router.put('/:id/accept', (req, res) => {
  const invite = invitations.find(i => i.id === req.params.id);
  if (!invite) {
    return res.status(404).json({ success: false, error: 'Invitation not found' });
  }
  invite.status = 'accepted';
  res.json({ success: true, data: invite });
});

// PUT /api/v1/invitations/:id/reject - Reject invitation
router.put('/:id/reject', (req, res) => {
  const invite = invitations.find(i => i.id === req.params.id);
  if (!invite) {
    return res.status(404).json({ success: false, error: 'Invitation not found' });
  }
  invite.status = 'rejected';
  res.json({ success: true, data: invite });
});

// DELETE /api/v1/invitations/:id - Delete invitation
router.delete('/:id', (req, res) => {
  const index = invitations.findIndex(i => i.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Invitation not found' });
  }
  invitations.splice(index, 1);
  res.json({ success: true, message: 'Invitation deleted' });
});

module.exports = router;