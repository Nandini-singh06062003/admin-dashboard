const express = require('express');
const router = express.Router();

let comments = [];
let idCounter = 1;

// GET /api/v1/comments - Get all comments
router.get('/', (req, res) => {
  const { taskId } = req.query;
  let result = comments;
  if (taskId) result = result.filter(c => c.taskId === taskId);
  res.json({ success: true, data: result });
});

// GET /api/v1/comments/:id - Get one comment
router.get('/:id', (req, res) => {
  const comment = comments.find(c => c.id === req.params.id);
  if (!comment) {
    return res.status(404).json({ success: false, error: 'Comment not found' });
  }
  res.json({ success: true, data: comment });
});

// POST /api/v1/comments - Create comment
router.post('/', (req, res) => {
  const { taskId, authorId, text } = req.body;

  if (!taskId || !authorId || !text) {
    return res.status(400).json({ success: false, error: 'taskId, authorId and text are required' });
  }

  const newComment = {
    id: String(idCounter++),
    taskId,
    authorId,
    text,
    createdAt: new Date().toISOString()
  };

  comments.push(newComment);
  res.status(201).json({ success: true, data: newComment });
});

// DELETE /api/v1/comments/:id - Delete comment
router.delete('/:id', (req, res) => {
  const index = comments.findIndex(c => c.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Comment not found' });
  }
  comments.splice(index, 1);
  res.json({ success: true, message: 'Comment deleted' });
});

module.exports = router;