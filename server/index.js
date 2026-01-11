const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/chat-app';

mongoose.connect(MONGODB_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log('MongoDB Connection Error:', err));

// Schemas
const UserSchema = new mongoose.Schema({
    username: { type: String, unique: true, required: true },
    avatar: String,
    status: { type: String, default: 'online' },
    friends: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    friendRequests: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
});

const MessageSchema = new mongoose.Schema({
    text: String,
    sender: String,
    senderId: String, // referring to user database ID
    channelId: String,
    timestamp: { type: Date, default: Date.now },
    type: { type: String, default: 'text' },
    contentUrl: String
});

const RoomSchema = new mongoose.Schema({
    id: { type: String, unique: true },
    name: String,
    type: { type: String, default: 'channel' }, // 'channel' or 'dm'
    members: [String]
});

const User = mongoose.model('User', UserSchema);
const Message = mongoose.model('Message', MessageSchema);
const Room = mongoose.model('Room', RoomSchema);

// REST API
app.post('/api/users/login', async (req, res) => {
    const { username } = req.body;
    try {
        let user = await User.findOne({ username }).populate('friends', 'username avatar status');
        if (!user) {
            user = new User({
                username,
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`
            });
            await user.save();
        }
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/users', async (req, res) => {
    try {
        const users = await User.find({}, 'username avatar status');
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/friends/add', async (req, res) => {
    const { userId, friendUsername } = req.body;
    try {
        const friend = await User.findOne({ username: friendUsername });
        if (!friend) return res.status(404).json({ error: 'User not found' });

        const user = await User.findById(userId);
        if (user.friends.includes(friend._id)) return res.status(400).json({ error: 'Already friends' });

        user.friends.push(friend._id);
        friend.friends.push(user._id);

        await user.save();
        await friend.save();

        const updatedUser = await User.findById(userId).populate('friends', 'username avatar status');
        res.json(updatedUser);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/messages/:channelId', async (req, res) => {
    try {
        const messages = await Message.find({ channelId: req.params.channelId }).sort({ timestamp: 1 });
        res.json(messages);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Socket.io Logic
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('join_room', (roomId) => {
        socket.join(roomId);
        console.log(`User ${socket.id} joined room ${roomId}`);
    });

    socket.on('send_message', async (data) => {
        const newMessage = new Message(data);
        await newMessage.save();
        io.to(data.channelId).emit('receive_message', newMessage);
    });

    socket.on('typing', (data) => {
        socket.to(data.channelId).emit('user_typing', data);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

const PORT = 5001;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
