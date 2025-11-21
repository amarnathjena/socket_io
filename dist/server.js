"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const http_1 = require("http");
const socket_io_1 = require("socket.io");
const path_1 = __importDefault(require("path"));
const app = (0, express_1.default)();
const httpServer = (0, http_1.createServer)(app);
const io = new socket_io_1.Server(httpServer);
const serverPort = 3000;
// serve static files from src (adjust if you build to dist)
app.use(express_1.default.static(path_1.default.join(__dirname)));
httpServer.listen(serverPort, () => console.log("HTTP + Socket.IO server running on port " + serverPort));
io.on("connection", (socket) => {
    console.log("User connected");
    socket.on("message", (msg) => {
        io.emit("message", msg); // broadcast it to all connected clients
    });
    socket.on("disconnect", () => console.log("User disconnected"));
});
