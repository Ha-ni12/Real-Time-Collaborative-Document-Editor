const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*", // Adjust this to match your client's origin for security
        methods: ["GET", "POST"]
    }
});

app.use(cors());
app.get('/', (req, res) => {
    res.send('Socket.IO server is running.');
});

// Handle WebSocket connections
io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    // Listen for "document-update" events
    socket.on('document-update', (data) => {
        // Broadcast the update to other clients
        socket.broadcast.emit('document-update', data);
    });

    // Disconnect event
    socket.on('disconnect', () => {
        console.log(`User disconnected: ${socket.id}`);
    });
});

// Start the server
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Socket.IO server running on http://localhost:${PORT}`);
});
