// File: controllers/adminController.js

const User = require('../models/User');
const redis = require('../config/redisClient');

// Get All Users with Pagination + Search + Redis Cache
exports.getAllUsers = async (req, res) => {
  try {
    const { page = 1, search = '', limit = 10 } = req.query;
    const query = {
      $or: [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ]
    };
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const cacheKey = `users:search=${search}:page=${page}:limit=${limit}`;

    // Check Redis cache
    const cached = await redis.get(cacheKey);
    if (cached) {
      return res.status(200).json({ source: 'cache', ...JSON.parse(cached) });
    }

    // Fetch from DB
    const total = await User.countDocuments(query);
    const users = await User.find(query, '-password')
      .skip(skip)
      .limit(parseInt(limit));

    const response = {
      source: 'database',
      users,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
    };

    // Cache for 60 sec
    await redis.set(cacheKey, JSON.stringify(response), 'EX', 60);

    res.status(200).json(response);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch users', error: err.message });
  }
};

// Delete User + Invalidate all users cache
exports.deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;
    await User.findByIdAndDelete(userId);
    await redis.flushall(); // clear all user-related keys
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete user', error: err.message });
  }
};

// Update User + Invalidate all users cache
exports.updateUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const updateData = req.body;
    const updatedUser = await User.findByIdAndUpdate(userId, updateData, { new: true });
    await redis.flushall(); // clear all user-related keys
    res.status(200).json({ message: 'User updated successfully', user: updatedUser });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update user', error: err.message });
  }
};
