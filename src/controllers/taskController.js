const Task = require('../models/Task');

exports.createTask = async (req, res) => {
  try {
    const { title, description, dueDate, category } = req.body;
    const task = await Task.create({
      userId: req.user.id,
      title,
      description,
      dueDate,
      category
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: 'Error creating task' });
  }
};

exports.listTasks = async (req, res) => {
  const { status, category, search } = req.query;
  const filter = { userId: req.user.id };
  if (status) filter.status = status;
  if (category) filter.category = category;
  if (search)
    filter.$or = [
      { title: new RegExp(search, 'i') },
      { description: new RegExp(search, 'i') }
    ];

  const tasks = await Task.find(filter).sort({ dueDate: 1 });
  res.json(tasks);
};

exports.updateTask = async (req, res) => {
  const { taskId } = req.params;
  const updates = req.body;
  const task = await Task.findOneAndUpdate(
    { _id: taskId, userId: req.user.id },
    { $set: updates },
    { new: true }
  );
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json(task);
};

exports.deleteTask = async (req, res) => {
  const { taskId } = req.params;
  const task = await Task.findOneAndDelete({ _id: taskId, userId: req.user.id });
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json({ message: 'Deleted successfully' });
};

exports.markCompleted = async (req, res) => {
  const { taskId } = req.params;
  const task = await Task.findOneAndUpdate(
    { _id: taskId, userId: req.user.id },
    { $set: { status: 'completed' } },
    { new: true }
  );
  res.json(task);
};

exports.markPending = async (req, res) => {
  const { taskId } = req.params;
  const task = await Task.findOneAndUpdate(
    { _id: taskId, userId: req.user.id },
    { $set: { status: 'pending' } },
    { new: true }
  );
  res.json(task);
};
