const { Worker } = require("bullmq");
const redis = require("../../config/redis");
const repo = require("./job.repository");

const worker = new Worker(
  "jobs-queue",
  async (job) => {
    await repo.updateJob(job.id, { status: "RUNNING" });

    // Simulate async task
    await new Promise((r) => setTimeout(r, 3000));

    if (Math.random() < 0.2) {
      throw new Error("Random execution failure");
    }

    const result = `Processed input: ${job.data.input}`;

    await repo.updateJob(job.id, {
      status: "COMPLETED",
      result,
    });

    return result;
  },
  { connection: redis }
);

worker.on("failed", async (job) => {
  await repo.updateJob(job.id, {
    status: "FAILED",
    attempts: job.attemptsMade,
  });
});

console.log("🟢 Job worker started");
