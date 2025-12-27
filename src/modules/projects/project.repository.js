const prisma = require("../../config/db");

exports.createProject = (name, userId) => {
  return prisma.project.create({
    data: {
      name,
      members: {
        create: {
          userId,
          role: "OWNER",
        },
      },
    },
  });
};

exports.getUserProjects = (userId) => {
  return prisma.project.findMany({
    where: {
      members: { some: { userId } },
    },
  });
};

exports.updateProject = (projectId, name) => {
  return prisma.project.update({
    where: { id: projectId },
    data: { name },
  });
};

exports.deleteProject = (projectId) => {
  return prisma.project.delete({ where: { id: projectId } });
};

exports.findMember = (projectId, userId) => {
  return prisma.projectMember.findUnique({
    where: {
      projectId_userId: { projectId, userId },
    },
  });
};

exports.updateMemberRole = (projectId, userId, role) => {
  return prisma.projectMember.update({
    where: {
      projectId_userId: { projectId, userId },
    },
    data: { role },
  });
};

exports.addMember = (projectId, userId, role) => {
  return prisma.projectMember.create({
    data: { projectId, userId, role },
  });
};
