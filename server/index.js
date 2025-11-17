import express from "express";
import { Server } from "socket.io";
import http from "http";

const app = express();

const server = http.createServer(app);
const io = new Server(server);

// store all rooms
const rooms = {};

server.listen(3000, () => {
  console.log("🚀 SERVER RUNNING ON PORT 3000");
});

app.get("/", (req, res) => res.send("SERVER IS LIVE!!!"));

io.on("connection", (socket) => {
  console.log("a user connected");

  // CREATE ROOM
  socket.on("create_room", ({ roomId }) => {
    rooms[roomId] = {
      users: [],
      videoState: null,
      chatMessages: [],
    };

    socket.join(roomId);
    rooms[roomId].users.push(socket.id);

    console.log("Room created:", roomId);
  });

  // JOIN ROOM
  socket.on("join_room", ({ roomId }) => {
    if (!rooms[roomId]) {
      socket.emit("Error message", "Room does not exist");
      return;
    }

    socket.join(roomId);
    rooms[roomId].users.push(socket.id);

    io.to(roomId).emit("user_joined", socket.id);
  });

  // VIDEO PLAY
  socket.on("video_play", ({ roomId, currentTime }) => {
    rooms[roomId].videoState = {
      ...rooms[roomId].videoState,
      isPlaying: true,
      currentTime,
    };

    socket.to(roomId).emit("video_play", { currentTime });
  });

  // VIDEO PAUSE
  socket.on("video_pause", ({ roomId, currentTime }) => {
    rooms[roomId].videoState = {
      ...rooms[roomId].videoState,
      isPlaying: false,
      currentTime,
    };

    socket.to(roomId).emit("video_pause", { currentTime });
  });

  // VIDEO SEEK
  socket.on("video_seek", ({ roomId, currentTime }) => {
    rooms[roomId].videoState = {
      ...rooms[roomId].videoState,
      currentTime,
    };

    socket.to(roomId).emit("video_seek", { currentTime });
  });
});
