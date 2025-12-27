const prisma = require("../../config/db");

exports.createWorkspace = (projectId, name) => {
  return prisma.workspace.create({
    data: { name, projectId },
  });
};

exports.getWorkspace = (id) => {
  return prisma.workspace.findUnique({ where: { id } });
};
