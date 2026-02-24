const { getSubscriber } = require('../config/redis');

setTimeout(async () => {
  const subscriber = getSubscriber();

  await subscriber.subscribe("order.created", (message) => {
    console.log("Order Created Event Received:", message);
  });
}, 2000);