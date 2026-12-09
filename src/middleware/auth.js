const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const pool = require('../db');

const hashToken = (t) => crypto.createHash('sha256').update(t).digest('hex');

// 1. TOKEN CHECK - ye hi asli auth hai
async function auth(req, res, next) {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Login required' });
    }
    const token = header.split(' ')[1];

    // Logout me revoke hua tha kya?
    const revoked = await pool.query(
      'SELECT 1 FROM revoked_tokens WHERE token_hash=$1',
      [hashToken(token)]
    );
    if (revoked.rows.length) {
      return res.status(401).json({ error: 'Token revoked, login again' });
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    if (payload.type !== 'access') {
      return res.status(401).json({ error: 'Invalid token type' });
    }

    req.user = payload; // { id, email, org_id, role }
    next();
  } catch (e) {
    return res.status(401).json({ error: 'Token expired or invalid' });
  }
}

// 2. ROLE CHECK - ye wala tera purana wala hai, isko bhi rakha hai
auth.requireRole = (...allowed) => (req, res, next) => {
  if (!req.user || !allowed.includes(req.user.role)) {
    return res.status(403).json({ error: 'Forbidden - you do not have permission' });
  }
  next();
};

// 3. TENANT CHECK - dusri org ka data nahi dekh sakta
auth.requireSameOrg = (req, res, next) => {
  const orgId = req.params.orgId || req.params.org_id || req.body.org_id || req.query.org_id;
  if (orgId && String(orgId) !== String(req.user.org_id)) {
    return res.status(403).json({ error: 'Not allowed for this organization' });
  }
  next();
};

module.exports = auth;