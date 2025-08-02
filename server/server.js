// File: server.js

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const path = require('path');
const redis = require('./config/redisClient');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
dbConnect = async () => {
  try {
    await connectDB();
    console.log('🟢 MongoDB connected');
  } catch (error) {
    console.error('🔴 MongoDB connection failed:', error.message);
    process.exit(1);
  }
};
dbConnect();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Serve static files from /uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/user', require('./routes/userRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

// Test route
app.get('/', (req, res) => {
  res.send('✅ API is running...');
});



app.get('/test-redis', async (req, res) => {
  try {
    await redis.set('hello', 'world');
    const value = await redis.get('hello');
    res.send(`Redis says: ${value}`);
  } catch (err) {
    res.status(500).send('Redis test failed: ' + err.message);
  }
});


// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
