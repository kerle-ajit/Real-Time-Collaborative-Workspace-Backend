const repo = require("./project.repository");

exports.createProject = async (name, userId) => {
  return repo.createProject(name, userId);
};

exports.getProjects = async (userId) => {
  return repo.getUserProjects(userId);
};

exports.updateProject = async (projectId, name, user) => {
  const member = await repo.findMember(projectId, user.id);
  if (!member || member.role !== "OWNER") throw new Error("Forbidden");
  return repo.updateProject(projectId, name);
};

exports.deleteProject = async (projectId, user) => {
  const member = await repo.findMember(projectId, user.id);
  if (!member || member.role !== "OWNER") throw new Error("Forbidden");
  return repo.deleteProject(projectId);
};

exports.inviteMember = async (projectId, userId, role, requester) => {
  const member = await repo.findMember(projectId, requester.id);
  if (!member || member.role !== "OWNER") throw new Error("Forbidden");
  return repo.addMember(projectId, userId, role);
};

exports.updateRole = async (projectId, userId, role, requester) => {
  const member = await repo.findMember(projectId, requester.id);
  if (!member || member.role !== "OWNER") throw new Error("Forbidden");
  return repo.updateMemberRole(projectId, userId, role);
};
