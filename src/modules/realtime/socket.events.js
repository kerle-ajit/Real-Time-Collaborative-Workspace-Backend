module.exports = (io, socket) => {
  socket.on("join-workspace", ({ workspaceId, userId }) => {
    socket.join(workspaceId);

    socket.to(workspaceId).emit("user:join", {
      userId,
      message: "User joined workspace",
    });
  });

  socket.on("leave-workspace", ({ workspaceId, userId }) => {
    socket.leave(workspaceId);

    socket.to(workspaceId).emit("user:leave", {
      userId,
      message: "User left workspace",
    });
  });

  socket.on("file:change", ({ workspaceId, file }) => {
    socket.to(workspaceId).emit("file:change", {
      file,
      timestamp: Date.now(),
    });
  });

  socket.on("cursor:update", ({ workspaceId, cursor }) => {
    socket.to(workspaceId).emit("cursor:update", {
      cursor,
      timestamp: Date.now(),
    });
  });
};
