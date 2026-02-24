require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const { connectRedis } = require('./config/redis');
const orderRoutes = require('./routes/order.routes');
const errorMiddleware = require('./middlewares/error.middleware');
require('./events/order.subscriber');

const app = express();
app.use(express.json());

connectDB();
connectRedis();

app.use('/orders', orderRoutes);

app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});