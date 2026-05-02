const express = require('express');
const { authMiddleware } = require('../middlewares/authMiddleware');
const { createTask, getTasks, getTaskById, updateTask, deleteTask } = require('../controllers/taskController');
const router = express.Router();

router.use(authMiddleware);
router.route('/').post(createTask).get(getTasks);
router.route('/:id').get(getTaskById).put(updateTask).delete(deleteTask);

module.exports = router;