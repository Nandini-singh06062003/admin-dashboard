const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const pool = require('../../db');
const auth = require('../../middleware/auth');
const router = express.Router();

const ACCESS_EXPIRES = '15m';
const REFRESH_DAYS = 7;

const hashToken = (t) => crypto.createHash('sha256').update(t).digest('hex');

const signAccess = (user, orgId, role) => jwt.sign(
  { id: user.id, email: user.email, org_id: orgId, role, type: 'access' },
  process.env.JWT_SECRET || 'secret',
  { expiresIn: ACCESS_EXPIRES }
);

const makeRefresh = async (userId) => {
  const token = crypto.randomBytes(40).toString('hex');
  const expires = new Date(Date.now() + REFRESH_DAYS * 24 * 60 * 60 * 1000);
  await pool.query(
    'INSERT INTO refresh_tokens (user_id, token_hash, expires_at) VALUES ($1,$2,$3)',
    [userId, hashToken(token), expires]
  );
  return token;
};

const getMembership = async (userId) => {
  const r = await pool.query(
    'SELECT org_id, role FROM memberships WHERE user_id=$1 LIMIT 1',
    [userId]
  );
  return r.rows[0] || { org_id: null, role: 'member' };
};

// REGISTER
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, org_id } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: 'Name, email and password are required' });
    const hash = await bcrypt.hash(password, 10);
    const r = await pool.query(
      'INSERT INTO users (name, email, password_hash) VALUES ($1,$2,$3) RETURNING id, name, email',
      [name, email, hash]
    );
    const user = r.rows[0];
    let membership = { org_id: org_id || null, role: 'member' };
    if (org_id) {
      await pool.query(
        'INSERT INTO memberships (org_id, user_id, role) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING',
        [org_id, user.id, 'member']
      );
    }
    const accessToken = signAccess(user, membership.org_id, membership.role);
    const refreshToken = await makeRefresh(user.id);
    res.status(201).json({ user, org_id: membership.org_id, role: membership.role, accessToken, refreshToken });
  } catch (e) {
    if (e.code === '23505') return res.status(400).json({ error: 'Email already exists' });
    res.status(500).json({ error: e.message });
  }
});

// LOGIN
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const r = await pool.query('SELECT * FROM users WHERE email=$1', [email]);
    if (!r.rows.length) return res.status(401).json({ error: 'Invalid email or password' });
    const user = r.rows[0];
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ error: 'Invalid email or password' });
    const membership = await getMembership(user.id);
    const accessToken = signAccess(user, membership.org_id, membership.role);
    const refreshToken = await makeRefresh(user.id);
    res.json({ user: { id: user.id, name: user.name, email: user.email }, org_id: membership.org_id, role: membership.role, accessToken, refreshToken });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// REFRESH - Rotation: purana khatam, naya milega
router.post('/refresh', async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(401).json({ error: 'Refresh token required' });
    const h = hashToken(refreshToken);
    const r = await pool.query('SELECT * FROM refresh_tokens WHERE token_hash=$1', [h]);
    if (!r.rows.length || r.rows[0].revoked || new Date(r.rows[0].expires_at) < new Date()) {
      return res.status(401).json({ error: 'Refresh token invalid or expired' });
    }
    // Purana revoke karo
    await pool.query('UPDATE refresh_tokens SET revoked=TRUE WHERE token_hash=$1', [h]);
    const userRes = await pool.query('SELECT id, name, email FROM users WHERE id=$1', [r.rows[0].user_id]);
    const user = userRes.rows[0];
    const membership = await getMembership(user.id);
    const accessToken = signAccess(user, membership.org_id, membership.role);
    const newRefresh = await makeRefresh(user.id);
    res.json({ accessToken, refreshToken: newRefresh, role: membership.role, org_id: membership.org_id });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// LOGOUT - dono token revoke
router.post('/logout', auth, async (req, res) => {
  try {
    const { refreshToken } = req.body;
    const header = req.headers.authorization;
    const access = header.split(' ')[1];
    await pool.query(
      'INSERT INTO revoked_tokens (token_hash, expires_at) VALUES ($1, NOW() + INTERVAL \'15 minutes\') ON CONFLICT DO NOTHING',
      [hashToken(access)]
    );
    if (refreshToken) {
      await pool.query('UPDATE refresh_tokens SET revoked=TRUE WHERE token_hash=$1', [hashToken(refreshToken)]);
    }
    res.json({ message: 'Logged out' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ME
router.get('/me', auth, async (req, res) => {
  const r = await pool.query('SELECT id, name, email FROM users WHERE id=$1', [req.user.id]);
  res.json({ ...r.rows[0], org_id: req.user.org_id, role: req.user.role });
});

module.exports = router;