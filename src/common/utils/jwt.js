const jwt = require("jsonwebtoken");
const {
  jwtAccessSecret,
  jwtRefreshSecret,
} = require("../../config/env");

exports.generateAccessToken = (payload) => {
  return jwt.sign(payload, jwtAccessSecret, { expiresIn: "15m" });
};

exports.generateRefreshToken = (payload) => {
  return jwt.sign(payload, jwtRefreshSecret, { expiresIn: "7d" });
};

exports.verifyAccessToken = (token) => {
  return jwt.verify(token, jwtAccessSecret);
};

exports.verifyRefreshToken = (token) => {
  return jwt.verify(token, jwtRefreshSecret);
};
