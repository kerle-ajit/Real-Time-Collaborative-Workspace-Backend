const { createAdapter } = require("@socket.io/redis-adapter");
const Redis = require("ioredis");
const { redisUrl } = require("../../config/env");

const pubClient = new Redis(redisUrl);
const subClient = pubClient.duplicate();

module.exports = {
  pubClient,
  subClient,
  redisAdapter: createAdapter(pubClient, subClient),
};
