const socketManager = (io) => {
  const users = {}; // To map socket IDs to room IDs

  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('join-room', ({ roomId, userId, userName }) => {
      socket.join(roomId);
      users[socket.id] = { roomId, userId, userName };

      // Notify others in the room
      socket.to(roomId).emit('user-connected', { userId, userName, socketId: socket.id });

      console.log(`User ${userId} joined room ${roomId}`);
    });

    // WebRTC Signaling
    socket.on('offer', ({ to, offer, from }) => {
      socket.to(to).emit('offer', { from, offer });
    });

    socket.on('answer', ({ to, answer, from }) => {
      socket.to(to).emit('answer', { from, answer });
    });

    socket.on('ice-candidate', ({ to, candidate, from }) => {
      socket.to(to).emit('ice-candidate', { from, candidate });
    });

    // Chat events
    socket.on('chat-message', ({ roomId, message, sender }) => {
      io.to(roomId).emit('chat-message', { message, sender, timestamp: new Date() });
    });

    socket.on('typing', ({ roomId, userName }) => {
      socket.to(roomId).emit('typing', { userName });
    });

    // Whiteboard events
    socket.on('whiteboard-draw', ({ roomId, data }) => {
      socket.to(roomId).emit('whiteboard-draw', data);
    });

    socket.on('clear-board', (roomId) => {
      socket.to(roomId).emit('clear-board');
    });

    // Screen share events
    socket.on('screen-share-start', ({ roomId, userId }) => {
      socket.to(roomId).emit('screen-share-start', { userId });
    });

    socket.on('screen-share-stop', ({ roomId, userId }) => {
      socket.to(roomId).emit('screen-share-stop', { userId });
    });

    socket.on('disconnect', () => {
      const user = users[socket.id];
      if (user) {
        socket.to(user.roomId).emit('user-disconnected', { userId: user.userId, socketId: socket.id });
        delete users[socket.id];
      }
      console.log('User disconnected:', socket.id);
    });
  });
};

export default socketManager;
