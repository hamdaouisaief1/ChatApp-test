const express = require("express");
// Import htttp  to create server
const http = require("http");
// Import Socket.io for real-time communication
const socketIo = require("socket.io");

const app = express();
// Create Express application instance
const server = http.createServer(app);
const io = socketIo(server, {
  cors: { origin: "*" }, //the *  alllow connections from any domain
});
// Listen for new socket connections
io.on("connection", (socket) => {
  // Log when a user connects with their unique socket idd
  console.log("User connected:", socket.id);
  // Listen for 'send_message' events from this socket
  socket.on("send_message", (data) => {
    // Broadcast the received message to ALL connected clients
    io.emit("receive_message", data);
  });
});

server.listen(3002, () => {
  console.log("qerverr runnibg on 3001");
});
