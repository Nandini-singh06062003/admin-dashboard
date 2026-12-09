const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// Health check
app.get('/health', (req, res) => res.json({ ok: true }));

// Routes
app.use('/api/v1/auth', require('./routes/v1/auth'));
app.use('/api/v1/organizations', require('./routes/v1/organizations'));
app.use('/api/v1/invitations', require('./routes/v1/invitations'));
app.use('/api/v1/teams', require('./routes/v1/teams'));
app.use('/api/v1/projects', require('./routes/v1/projects'));
app.use('/api/v1/milestones', require('./routes/v1/milestones'));
app.use('/api/v1/tasks', require('./routes/v1/tasks'));
app.use('/api/v1/comments', require('./routes/v1/comments'));
app.use('/api/v1/activity', require('./routes/v1/activity'));

// 404
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message });
});

module.exports = app;