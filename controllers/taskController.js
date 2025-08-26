const taskService = require('../data/taskService');
const mongoose = require('mongoose');

exports.getAllTasks = async (req, res) => {
  const tasks = await taskService.getAllTasks();
  res.json(tasks);
};

exports.getTaskById = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ error: 'Invalid ID' });

  const task = await taskService.getTaskById(id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
};

exports.createTask = async (req, res) => {
  try {
    const task = await taskService.createTask(req.body);
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateTask = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ error: 'Invalid ID' });

  const updated = await taskService.updateTask(id, req.body);
  if (!updated) return res.status(404).json({ error: 'Task not found' });
  res.json(updated);
};

exports.deleteTask = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ error: 'Invalid ID' });

  const deleted = await taskService.deleteTask(id);
  if (!deleted) return res.status(404).json({ error: 'Task not found' });
  res.status(204).send();
};

