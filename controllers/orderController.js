const Order = require('../models/Order');

const createOrder = async (req, res, next) => {
  try {
    const order = await Order.create({ ...req.body, userId: req.user._id, paymentMethod: req.body.paymentMethod || 'upi-manual' });
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

const myOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

module.exports = { createOrder, myOrders };
