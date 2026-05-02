const User = require('../models/User');

const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('_id name email role');
    res.json(users);
  } catch (error) {
    next(error);
  }
};

const getAllUsersAdmin = async (req, res, next) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Only admins can view all contacts' });
    }
    const users = await User.find().select('_id name email role createdAt');
    res.json(users);
  } catch (error) {
    next(error);
  }
};

module.exports = { getUsers, getAllUsersAdmin };
