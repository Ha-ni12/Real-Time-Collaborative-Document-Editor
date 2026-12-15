const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

/**
 * Create and return the Express app + HTTP server + Socket.IO server.
 * Exported so it can be spawned on an arbitrary port in tests.
 */
function createServer() {
    const app = express();
    const server = http.createServer(app);
    const io = new Server(server, {
        cors: {
            origin: process.env.CORS_ORIGIN || "*", // tighten in production
            methods: ["GET", "POST"]
        }
    });

    app.use(cors());
    app.get('/', (req, res) => {
        res.send('Socket.IO server is running.');
    });

    // Live health/resource check endpoint.
    app.get('/health', (req, res) => {
        res.json({ status: 'ok', uptime: process.uptime() });
    });

    // Handle WebSocket connections.
    io.on('connection', (socket) => {
        console.log(`User connected: ${socket.id}`);

        socket.on('document-update', (data) => {
            // Broadcast the update to every other connected client.
            socket.broadcast.emit('document-update', data);
        });

        socket.on('disconnect', () => {
            console.log(`User disconnected: ${socket.id}`);
        });
    });

    return { app, server, io };
}

// Only listen when run directly (not when required by tests).
if (require.main === module) {
    const PORT = process.env.PORT || 3000;
    const { server } = createServer();
    server.listen(PORT, () => {
        console.log(`Socket.IO server running on http://localhost:${PORT}`);
    });
}

module.exports = { createServer };