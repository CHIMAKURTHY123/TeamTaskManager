const Task = require('../models/Task');
const Project = require('../models/Project');

const createTask = async (req, res, next) => {
  try {
    const { title, description, project, assignedTo, dueDate, status } = req.body;
    const projectDoc = await Project.findById(project);
    if (!projectDoc) {
      return res.status(404).json({ message: 'Project not found' });
    }
    const isMember = projectDoc.owner.equals(req.user._id) || projectDoc.members.some((member) => member.equals(req.user._id));
    if (!isMember) {
      return res.status(403).json({ message: 'Access denied to this project' });
    }
    const task = await Task.create({
      title,
      description,
      project,
      assignedTo,
      dueDate,
      status: status || 'pending',
      createdBy: req.user._id,
    });
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({
      $or: [{ createdBy: req.user._id }, { assignedTo: req.user._id }],
    })
      .populate('project', 'name')
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('project', 'name')
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email');
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    const isRelated = task.createdBy.equals(req.user._id) || (task.assignedTo && task.assignedTo.equals(req.user._id));
    if (!isRelated && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }
    res.json(task);
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    const isAuthorOrAdmin = task.createdBy.equals(req.user._id) || req.user.role === 'admin';
    if (!isAuthorOrAdmin) {
      return res.status(403).json({ message: 'Only creator or admin can update this task' });
    }
    const { title, description, status, assignedTo, dueDate } = req.body;
    task.title = title || task.title;
    task.description = description || task.description;
    task.status = status || task.status;
    task.assignedTo = assignedTo || task.assignedTo;
    task.dueDate = dueDate || task.dueDate;
    await task.save();
    res.json(task);
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    const isAuthorOrAdmin = task.createdBy.equals(req.user._id) || req.user.role === 'admin';
    if (!isAuthorOrAdmin) {
      return res.status(403).json({ message: 'Only creator or admin can delete this task' });
    }
    await task.remove();
    res.json({ message: 'Task deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { createTask, getTasks, getTaskById, updateTask, deleteTask };
