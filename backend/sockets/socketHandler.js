const { Server } = require('socket.io');

const socketHandler = (server) => {
    const io = new Server(server, {
        cors: {
            origin: process.env.CLIENT_URL || "http://localhost:5173",
            methods: ["GET", "POST"]
        }
    });

    io.on('connection', (socket) => {
        console.log(`🔌 New client connected: ${socket.id}`);

        // Join admin room if needed (we'll implement auth midleware later)
        socket.on('joinAdminRoom', () => {
            socket.join('admin_room');
            console.log(`🛡️ Socket ${socket.id} joined admin_room`);
        });

        socket.on('disconnect', () => {
            console.log(`👋 Client disconnected: ${socket.id}`);
        });
    });

    return io;
};

module.exports = socketHandler;
