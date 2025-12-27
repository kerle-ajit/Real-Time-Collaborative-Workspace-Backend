const service = require("./job.service");
const { v4: uuid } = require("uuid");

exports.createJob = async (req, res) => {
  const jobId = uuid();

  const job = await service.submitJob("code-execution", {
    jobId,
    input: req.body.input || "default",
  });

  res.status(202).json(job);
};

exports.getJob = async (req, res) => {
  const job = await service.getJobStatus(req.params.id);
  if (!job) return res.status(404).json({ message: "Job not found" });

  res.json(job);
};
