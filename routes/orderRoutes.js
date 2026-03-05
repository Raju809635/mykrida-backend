const router = require('express').Router();
const { createOrder, myOrders } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createOrder);
router.get('/my', protect, myOrders);

module.exports = router;
