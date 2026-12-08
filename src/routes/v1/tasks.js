const express = require('express');
const router = express.Router();

let tasks = [];
let idCounter = 1;

// GET /api/v1/tasks - Get all tasks with filter
router.get('/', (req, res) => {
  const { projectId, milestoneId, status, assigneeId, priority } = req.query;
  let result = tasks;
  if (projectId) result = result.filter(t => t.projectId === projectId);
  if (milestoneId) result = result.filter(t => t.milestoneId === milestoneId);
  if (status) result = result.filter(t => t.status === status);
  if (assigneeId) result = result.filter(t => t.assigneeId === assigneeId);
  if (priority) result = result.filter(t => t.priority === priority);
  res.json({ success: true, data: result });
});

// GET /api/v1/tasks/:id - Get one task
router.get('/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) {
    return res.status(404).json({ success: false, error: 'Task not found' });
  }
  res.json({ success: true, data: task });
});

// POST /api/v1/tasks - Create task
router.post('/', (req, res) => {
  const { projectId, title, description, assigneeId, milestoneId, priority, dueDate } = req.body;

  if (!projectId || !title) {
    return res.status(400).json({ success: false, error: 'projectId and title are required' });
  }

  const newTask = {
    id: String(idCounter++),
    projectId,
    milestoneId: milestoneId || null,
    title,
    description: description || '',
    assigneeId: assigneeId || null,
    status: 'todo',
    priority: priority || 'medium',
    dueDate: dueDate || null,
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);
  res.status(201).json({ success: true, data: newTask });
});

// PUT /api/v1/tasks/:id - Update task
router.put('/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) {
    return res.status(404).json({ success: false, error: 'Task not found' });
  }
  if (req.body.title) task.title = req.body.title;
  if (req.body.description !== undefined) task.description = req.body.description;
  if (req.body.status) task.status = req.body.status;
  if (req.body.priority) task.priority = req.body.priority;
  if (req.body.assigneeId !== undefined) task.assigneeId = req.body.assigneeId;
  if (req.body.milestoneId !== undefined) task.milestoneId = req.body.milestoneId;
  if (req.body.dueDate) task.dueDate = req.body.dueDate;
  res.json({ success: true, data: task });
});

// DELETE /api/v1/tasks/:id - Delete task
router.delete('/:id', (req, res) => {
  const index = tasks.findIndex(t => t.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Task not found' });
  }
  tasks.splice(index, 1);
  res.json({ success: true, message: 'Task deleted' });
});

module.exports = router;