const Order = require('../models/order.model');
const { getPublisher } = require('../config/redis');

const createOrder = async (data) => {
  const order = await Order.create(data);

  const publisher = getPublisher();
  await publisher.publish("order.created", JSON.stringify(order));

  return order;
};

const getOrders = async () => {
  return Order.find();
};

const getOrderById = async (id) => {
  return Order.findById(id);
};

const updateOrder = async (id, updateData) => {
  return Order.findByIdAndUpdate(id, updateData, { new: true });
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder
};