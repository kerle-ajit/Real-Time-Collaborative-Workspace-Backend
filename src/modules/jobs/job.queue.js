const { Queue } = require("bullmq");
const redis = require("../../config/redis");

const jobQueue = new Queue("jobs-queue", {
  connection: redis,
});

module.exports = jobQueue;
