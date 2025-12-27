const repo = require("./workspace.repository");
const projectRepo = require("../projects/project.repository");

exports.createWorkspace = async (projectId, name, user) => {
  const member = await projectRepo.findMember(projectId, user.id);
  if (!member) throw new Error("Forbidden");
  return repo.createWorkspace(projectId, name);
};

exports.getWorkspace = async (id) => {
  return repo.getWorkspace(id);
};
