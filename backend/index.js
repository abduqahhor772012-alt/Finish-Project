
const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'secret';
const DB_PATH = path.join(__dirname, 'users.json');

app.use(cors());
app.use(express.json());

// Helper to read/write users
const getUsers = () => JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
const saveUsers = (users) => fs.writeFileSync(DB_PATH, JSON.stringify(users, null, 2));

// Register Route
app.post('/api/register', async (req, res) => {
    try {
        const { username, password, role } = req.body;
        const users = getUsers();

        if (users.find(u => u.username === username)) {
            return res.status(400).json({ message: 'Bunday foydalanuvchi mavjud' });
        }

        if (role === 'admin') {
            return res.status(403).json({ message: 'Admin sifatida ro\'yxatdan o\'tish mumkin emas' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = { id: Date.now(), username, password: hashedPassword, role };
        users.push(newUser);
        saveUsers(users);

        const token = jwt.sign({ id: newUser.id, role: newUser.role }, JWT_SECRET, { expiresIn: '30d' });
        res.status(201).json({ token, user: { username, role } });
    } catch (err) {
        res.status(500).json({ message: 'Serverda xatolik yuz berdi' });
    }
});

// Login Route
app.post('/api/login', async (req, res) => {
    try {
        const { username, password, role } = req.body;
        const users = getUsers();
        const user = users.find(u => u.username === username);

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(400).json({ message: 'Login yoki parol noto\'g\'ri' });
        }

        if (role && user.role !== role) {
            return res.status(403).json({ message: `Siz ${role === 'admin' ? 'Admin' : role === 'teacher' ? "O'qituvchi" : 'Talaba'} paneliga kira olmaysiz!` });
        }

        if (role === 'admin' && username !== 'Abduqahhor') {
            return res.status(403).json({ message: 'Admin paneliga faqat boshqaruvchi (Abduqahhor) kira oladi!' });
        }

        const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '30d' });
        res.json({ token, user: { username: user.username, role: user.role } });
    } catch (err) {
        res.status(500).json({ message: 'Serverda xatolik yuz berdi' });
    }
});

// Get Me Route
app.get('/api/me', (req, res) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Token topilmadi' });

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        const users = getUsers();
        const user = users.find(u => u.id === decoded.id);
        if (!user) return res.status(404).json({ message: 'Foydalanuvchi topilmadi' });

        res.json({ username: user.username, role: user.role });
    } catch (err) {
        res.status(401).json({ message: 'Token yaroqsiz' });
    }
});

const server = app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

server.on('error', (err) => {
    console.error('SERVER ERROR:', err);
});

server.on('close', () => {
    console.log('SERVER CLOSED');
});

// Keep-alive to prevent premature exit
setInterval(() => {}, 10000);
