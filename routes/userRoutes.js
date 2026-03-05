const router = require('express').Router();
const { getMe } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.get('/me', protect, getMe);

module.exports = router;
