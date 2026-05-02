const express = require('express');
const { authMiddleware } = require('../middlewares/authMiddleware');
const { getDashboardMetrics } = require('../controllers/dashboardController');
const router = express.Router();

router.use(authMiddleware);
router.get('/', getDashboardMetrics);

module.exports = router;
