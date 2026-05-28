import { Server } from "socket.io";
import http from "http";
import express from "express";

const app = express();

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

// Store online users and room mapping
const users = {}; // userId -> socketId
const socketToRoom = {}; // socketId -> roomId

export const getReceiverSocketId = (receiverId) => {
  return users[receiverId];
};

io.on("connection", (socket) => {
  console.log("a user connected", socket.id);
  const userId = socket.handshake.query.userId;
  if (userId) {
    users[userId] = socket.id;
  }

  // Used to send online users to all clients
  io.emit("getOnlineUsers", Object.keys(users));

  // --- Room Management ---
  socket.on("join-room", (roomId) => {
    socket.join(roomId);
    socketToRoom[socket.id] = roomId;
    console.log(`User ${socket.id} joined room ${roomId}`);
    
    // Notify others in room
    socket.to(roomId).emit("user-connected", socket.id);
  });

  // --- WebRTC Signaling ---
  socket.on("offer", (payload) => {
    // payload: { target: socketId, offer: sdp, sender: socketId }
    io.to(payload.target).emit("offer", {
      offer: payload.offer,
      sender: socket.id
    });
  });

  socket.on("answer", (payload) => {
    // payload: { target: socketId, answer: sdp }
    io.to(payload.target).emit("answer", {
      answer: payload.answer,
      sender: socket.id
    });
  });

  socket.on("ice-candidate", (payload) => {
    // payload: { target: socketId, candidate: ice }
    io.to(payload.target).emit("ice-candidate", {
      candidate: payload.candidate,
      sender: socket.id
    });
  });

  // --- Collaboration & Chat ---
  socket.on("chat-message", (data) => {
    // data: { roomId, message, senderName }
    socket.to(data.roomId).emit("chat-message", data);
  });

  socket.on("typing", (data) => {
    // data: { roomId, userId, isTyping }
    socket.to(data.roomId).emit("typing", data);
  });

  socket.on("whiteboard-draw", (data) => {
    // data: { roomId, drawingData }
    socket.to(data.roomId).emit("whiteboard-draw", data);
  });

  socket.on("screen-share-start", (roomId) => {
    socket.to(roomId).emit("screen-share-start", socket.id);
  });

  socket.on("screen-share-stop", (roomId) => {
    socket.to(roomId).emit("screen-share-stop", socket.id);
  });

  // --- Disconnect ---
  socket.on("disconnect", () => {
    console.log("user disconnected", socket.id);
    const roomId = socketToRoom[socket.id];
    if (roomId) {
      socket.to(roomId).emit("user-disconnected", socket.id);
      delete socketToRoom[socket.id];
    }
    
    if (userId) {
      delete users[userId];
    }
    io.emit("getOnlineUsers", Object.keys(users));
  });
});

export { app, io, server };
