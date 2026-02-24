const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  productName: { type: String, required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  status: { type: String, default: 'CREATED' }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);