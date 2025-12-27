const http = require("http");
const app = require("./app");
const { port } = require("./config/env");
const initSocket = require("./modules/realtime/socket.server");

const server = http.createServer(app);

// Initialize WebSocket
initSocket(server);

server.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});
