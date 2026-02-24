const redis = require('redis');

let publisher;
let subscriber;

const connectRedis = async () => {
  publisher = redis.createClient({
    socket: { host: process.env.REDIS_HOST || 'localhost' }
  });

  subscriber = publisher.duplicate();

  await publisher.connect();
  await subscriber.connect();

  console.log('Redis connected');
};

module.exports = {
  connectRedis,
  getPublisher: () => publisher,
  getSubscriber: () => subscriber
};