const service = require("./workspace.service");

exports.create = async (req, res) => {
  try {
    const ws = await service.createWorkspace(
      req.params.projectId,
      req.body.name,
      req.user
    );
    res.status(201).json(ws);
  } catch (e) {
    res.status(403).json({ message: e.message });
  }
};

exports.get = async (req, res) => {
  const ws = await service.getWorkspace(req.params.id);
  res.json(ws);
};
