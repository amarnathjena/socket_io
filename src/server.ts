import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import path from "path";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);
const serverPort = 3000;

// serve static files from src (adjust if you build to dist)
app.use(express.static(path.join(__dirname)));

httpServer.listen(serverPort, () =>
  console.log("HTTP + Socket.IO server running on port " + serverPort)
);

io.on("connection", (socket) => {
  console.log("User connected");

  socket.on("message", (msg) => { // when a message is received from a client
    io.emit("message", msg); // broadcast it to all connected clients
  });

  socket.on("disconnect", () => console.log("User disconnected"));
});