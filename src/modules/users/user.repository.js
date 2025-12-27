const prisma = require("../../config/db");

exports.findByEmail = (email) => {
  return prisma.user.findUnique({ where: { email } });
};

exports.createUser = (data) => {
  return prisma.user.create({ data });
};
