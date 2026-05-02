const Project = require('../models/Project');
const Task = require('../models/Task');

const getDashboardMetrics = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const totalProjects = await Project.countDocuments({ $or: [{ owner: userId }, { members: userId }] });
    const totalTasks = await Task.countDocuments({ $or: [{ createdBy: userId }, { assignedTo: userId }] });
    const overdueTasks = await Task.countDocuments({
      $and: [
        { dueDate: { $lt: new Date() } },
        { status: { $ne: 'done' } },
        { $or: [{ createdBy: userId }, { assignedTo: userId }] },
      ],
    });

    res.json({ totalProjects, totalTasks, overdueTasks });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboardMetrics };
