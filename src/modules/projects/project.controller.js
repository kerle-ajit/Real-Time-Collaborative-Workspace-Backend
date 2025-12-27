const service = require("./project.service");

exports.create = async (req, res) => {
  const project = await service.createProject(req.body.name, req.user.id);
  res.status(201).json(project);
};

exports.list = async (req, res) => {
  const projects = await service.getProjects(req.user.id);
  res.json(projects);
};

exports.update = async (req, res) => {
  try {
    const project = await service.updateProject(
      req.params.id,
      req.body.name,
      req.user
    );
    res.json(project);
  } catch (e) {
    res.status(403).json({ message: e.message });
  }
};

exports.remove = async (req, res) => {
  try {
    await service.deleteProject(req.params.id, req.user);
    res.status(204).end();
  } catch (e) {
    res.status(403).json({ message: e.message });
  }
};

exports.invite = async (req, res) => {
  try {
    const member = await service.inviteMember(
      req.params.id,
      req.body.userId,
      req.body.role,
      req.user
    );
    res.status(201).json(member);
  } catch (e) {
    res.status(403).json({ message: e.message });
  }
};

exports.updateRole = async (req, res) => {
  try {
    const member = await service.updateRole(
      req.params.id,
      req.body.userId,
      req.body.role,
      req.user
    );
    res.json(member);
  } catch (e) {
    res.status(403).json({ message: e.message });
  }
};
