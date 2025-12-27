const prisma = require("../../config/db");

exports.createJob = (data) => {
  return prisma.job.create({ data });
};

exports.updateJob = (id, data) => {
  return prisma.job.update({
    where: { id },
    data,
  });
};

exports.getJob = (id) => {
  return prisma.job.findUnique({ where: { id } });
};
