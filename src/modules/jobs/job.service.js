const jobQueue = require("./job.queue");
const repo = require("./job.repository");

exports.submitJob = async (type, payload) => {
  // idempotency key
  const jobId = payload.jobId;

  const job = await repo.createJob({
    id: jobId,
    type,
    status: "PENDING",
  });

  await jobQueue.add(
    type,
    payload,
    {
      jobId,
      attempts: 3,
      backoff: 5000,
    }
  );

  return job;
};

exports.getJobStatus = (jobId) => {
  return repo.getJob(jobId);
};
