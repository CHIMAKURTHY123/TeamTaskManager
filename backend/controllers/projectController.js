const Project = require('../models/Project');

const createProject = async (req, res, next) => {
  try {
    const { name, description, members, status } = req.body;
    const project = await Project.create({
      name,
      description,
      owner: req.user._id,
      members: members || [],
      status: status || 'active',
    });
    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
};

const getProjects = async (req, res, next) => {
  try {
    const projects = await Project.find({
      $or: [{ owner: req.user._id }, { members: req.user._id }],
    }).populate('owner', 'name email role').populate('members', 'name email role');
    res.json(projects);
  } catch (error) {
    next(error);
  }
};

const getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('owner', 'name email role')
      .populate('members', 'name email role');
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    const canAccess = project.owner.equals(req.user._id) || project.members.some((member) => member._id.equals(req.user._id));
    if (!canAccess) {
      return res.status(403).json({ message: 'Access denied' });
    }
    res.json(project);
  } catch (error) {
    next(error);
  }
};

const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    if (!project.owner.equals(req.user._id) && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Only the owner or admin can update this project' });
    }
    const { name, description, members, status } = req.body;
    project.name = name || project.name;
    project.description = description || project.description;
    if (members) project.members = members;
    if (status) project.status = status;
    await project.save();
    res.json(project);
  } catch (error) {
    next(error);
  }
};

const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    if (!project.owner.equals(req.user._id) && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Only the owner or admin can delete this project' });
    }
    await project.remove();
    res.json({ message: 'Project deleted' });
  } catch (error) {
    next(error);
  }
};

const getProjectMembers = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('owner', '_id name email role')
      .populate('members', '_id name email role');
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    const canAccess = project.owner.equals(req.user._id) || project.members.some((member) => member._id.equals(req.user._id));
    if (!canAccess && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }
    const allMembers = [project.owner, ...project.members];
    const uniqueMembers = [...new Map(allMembers.map((m) => [m._id.toString(), m])).values()];
    res.json({ projectName: project.name, members: uniqueMembers });
  } catch (error) {
    next(error);
  }
};

module.exports = { createProject, getProjects, getProjectById, updateProject, deleteProject, getProjectMembers };
