const userRepo = require("../users/user.repository");
const { hashPassword, comparePassword } = require("../../common/utils/password");
const {
  generateAccessToken,
  generateRefreshToken,
} = require("../../common/utils/jwt");
const ROLES = require("../../common/constants/roles");

exports.register = async ({ email, password }) => {
  const existing = await userRepo.findByEmail(email);
  if (existing) throw new Error("User already exists");

  const hashed = await hashPassword(password);

  const user = await userRepo.createUser({
    email,
    password_hash: hashed,
  });

  const payload = { id: user.id, role: ROLES.OWNER };

  return {
    accessToken: generateAccessToken(payload),
    refreshToken: generateRefreshToken(payload),
  };
};

exports.login = async ({ email, password }) => {
  const user = await userRepo.findByEmail(email);
  if (!user) throw new Error("Invalid credentials");

  const valid = await comparePassword(password, user.password_hash);
  if (!valid) throw new Error("Invalid credentials");

  const payload = { id: user.id, role: ROLES.OWNER };

  return {
    accessToken: generateAccessToken(payload),
    refreshToken: generateRefreshToken(payload),
  };
};
