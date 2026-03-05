const router = require('express').Router();
const { listEvents, createEvent, registerEvent } = require('../controllers/eventController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', listEvents);
router.post('/', protect, createEvent);
router.post('/:id/register', protect, registerEvent);

module.exports = router;
