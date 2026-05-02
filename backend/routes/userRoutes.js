const express = require('express');
const { authMiddleware } = require('../middlewares/authMiddleware');
const { getUsers, getAllUsersAdmin } = require('../controllers/userController');
const router = express.Router();

router.use(authMiddleware);
router.get('/', getUsers);
router.get('/admin/all-contacts', getAllUsersAdmin);

module.exports = router;
