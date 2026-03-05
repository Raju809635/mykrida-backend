const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        quantity: Number,
        price: Number
      }
    ],
    totalAmount: Number,
    paymentMethod: { type: String, enum: ['upi-manual', 'razorpay', 'stripe'], default: 'upi-manual' },
    paymentStatus: { type: String, enum: ['pending', 'confirmed', 'failed'], default: 'pending' },
    status: {
      type: String,
      enum: ['order-placed', 'packed', 'shipped', 'out-for-delivery', 'delivered'],
      default: 'order-placed'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
