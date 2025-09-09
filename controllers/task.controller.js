         const Task = require('../models/task.model')
      const createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);
       res.status(201).json(task);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Title must be unique' })
    }
    res.status(500).json({ message: err.message });
  }
}
const getTasks = async (req, res) => {
    const { priority, status } = req.query;
  const filter = {};

       if (priority) filter.priority = priority.toLowerCase()
  if (status === 'completed') filter.isCompleted = true
     if (status === 'pending') filter.isCompleted = false

      const tasks = await Task.find(filter);
  res.json(tasks)
}
const updateTask = async (req, res) => {
  try {
    const updateData = {};
    const { title, description, priority, isCompleted } = req.body;

       if (title) updateData.title = title;
         if (description) updateData.description = description;
      if (priority) updateData.priority = priority.toLowerCase();
    if (isCompleted !== undefined) {
         updateData.isCompleted = isCompleted;
      if (isCompleted) updateData.completionDate = new Date();
    }

    const task = await Task.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!task) return res.status(404).json({ message: 'Task not found' });

    res.json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
const deleteTasksByPriority = async (req, res) => {
       const { priority } = req.query;
        if (!priority) return res.status(400).json({ message: 'Priority is required' })
      const result = await Task.deleteMany({ priority: priority.toLowerCase() })
  res.json({ message: `${result.deletedCount} task(s) deleted` });
}
module.exports = { createTask, getTasks, updateTask, deleteTasksByPriority }