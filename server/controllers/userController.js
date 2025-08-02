// File: controllers/userController.js

const User = require('../models/User');
const redis = require('../config/redisClient');

// Get Own Profile with Redis caching
exports.getMyProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    // Check Redis cache
    const cachedUser = await redis.get(`user:${userId}`);
    if (cachedUser) {
      return res.status(200).json({ user: JSON.parse(cachedUser), fromCache: true });
    }

    // If not cached, fetch from DB
    const user = await User.findById(userId).select('-password -refreshToken');
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Save to cache for 15 minutes
    await redis.set(`user:${userId}`, JSON.stringify(user), 'EX', 15 * 60);

    res.status(200).json({ user });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch profile', error: err.message });
  }
};

// Update Own Profile and clear Redis cache
exports.updateMyProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { name } = req.body;
    const updateData = { name };

    if (req.file) {
      updateData.profileImage = req.file.filename;
    }

    const updatedUser = await User.findByIdAndUpdate(userId, updateData, { new: true }).select('-password -refreshToken');

    // Invalidate Redis cache for this user
    await redis.del(`user:${userId}`);

    res.status(200).json({ message: 'Profile updated', user: updatedUser });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update profile', error: err.message });
  }
};
