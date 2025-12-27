const jwt = require("jsonwebtoken");
const { jwtAccessSecret } = require("../../config/env");
const socketEvents = require("./socket.events");
const { redisAdapter } = require("./redis.adapter");

module.exports = (server) => {
  const { Server } = require("socket.io");

  const io = new Server(server, {
    cors: {
      origin: "*",
    },
  });

  // Enable Redis adapter (works even for single instance)
  io.adapter(redisAdapter);

  // JWT Auth for sockets
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error("Unauthorized"));

    try {
      const decoded = jwt.verify(token, jwtAccessSecret);
      socket.user = decoded;
      next();
    } catch (err) {
      next(new Error("Invalid token"));
    }
  });

  io.on("connection", (socket) => {
    console.log("🟢 Socket connected:", socket.user.id);

    socketEvents(io, socket);

    socket.on("disconnect", () => {
      console.log("🔴 Socket disconnected:", socket.user.id);
    });
  });

  return io;
};
