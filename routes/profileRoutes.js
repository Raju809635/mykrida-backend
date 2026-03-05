const router = require('express').Router();
const { getProfile, upsertProfile } = require('../controllers/profileController');
const { protect } = require('../middleware/authMiddleware');

router.get('/:userId', getProfile);
router.put('/:userId', protect, upsertProfile);

module.exports = router;
