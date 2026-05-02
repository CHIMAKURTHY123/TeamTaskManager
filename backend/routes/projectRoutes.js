const express = require('express');
const { authMiddleware } = require('../middlewares/authMiddleware');
const { createProject, getProjects, getProjectById, updateProject, deleteProject, getProjectMembers } = require('../controllers/projectController');
const router = express.Router();

router.use(authMiddleware);
router.route('/').get(getProjects).post(createProject);
router.route('/:id').get(getProjectById).put(updateProject).delete(deleteProject);
router.route('/:id/members').get(getProjectMembers);

module.exports = router;
