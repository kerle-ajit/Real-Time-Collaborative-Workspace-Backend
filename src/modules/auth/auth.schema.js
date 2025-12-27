exports.registerSchema = ({ email, password }) => {
  if (!email || !password) return "Email and password required";
  if (password.length < 6) return "Password too short";
  return null;
};
