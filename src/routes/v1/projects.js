const express = require('express');
const pool = require('../../db');
const auth = require('../../middleware/auth');
const router = express.Router();

// GET all - sirf apni org ke
router.get('/', auth, async (req, res) => {
  try {
    const r = await pool.query(
      'SELECT * FROM projects WHERE org_id=$1 ORDER BY created_at DESC',
      [req.user.org_id]
    );
    res.json({ success: true, data: r.rows });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET one - tenant check
router.get('/:id', auth, async (req, res) => {
  try {
    const r = await pool.query('SELECT * FROM projects WHERE id=$1', [req.params.id]);
    if (!r.rows.length) return res.status(404).json({ error: 'Project not found' });
    if (String(r.rows[0].org_id) !== String(req.user.org_id)) {
      return res.status(403).json({ error: 'Not allowed for this organization' });
    }
    res.json({ success: true, data: r.rows[0] });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST - sirf Admin / Manager
router.post('/', auth, auth.requireRole('admin', 'manager', 'owner'), async (req, res) => {
  try {
    const { name, description, team_id } = req.body;
    if (!name) return res.status(400).json({ error: 'Name required' });
    const r = await pool.query(
      'INSERT INTO projects (org_id, team_id, name, description, created_by) VALUES ($1,$2,$3,$4,$5) RETURNING *',
      [req.user.org_id, team_id || null, name, description || '', req.user.id]
    );
    res.status(201).json({ success: true, data: r.rows[0] });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// DELETE - sirf Admin
router.delete('/:id', auth, auth.requireRole('admin', 'owner'), async (req, res) => {
  try {
    const check = await pool.query('SELECT * FROM projects WHERE id=$1', [req.params.id]);
    if (!check.rows.length) return res.status(404).json({ error: 'Project not found' });
    if (String(check.rows[0].org_id) !== String(req.user.org_id)) {
      return res.status(403).json({ error: 'Not allowed for this organization' });
    }
    await pool.query('DELETE FROM projects WHERE id=$1', [req.params.id]);
    res.json({ success: true, message: 'Deleted' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;