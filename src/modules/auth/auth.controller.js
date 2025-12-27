const authService = require("./auth.service");
const { registerSchema } = require("./auth.schema");

exports.register = async (req, res) => {
  const error = registerSchema(req.body);
  if (error) return res.status(400).json({ message: error });

  try {
    const tokens = await authService.register(req.body);
    res.status(201).json(tokens);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const tokens = await authService.login(req.body);
    res.status(200).json(tokens);
  } catch (err) {
    res.status(401).json({ message: err.message });
  }
};
