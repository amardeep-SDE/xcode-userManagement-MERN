// File: routes/userRoutes.js

const express = require('express');
const router = express.Router();

const { getMyProfile, updateMyProfile } = require('../controllers/userController');
const verifyToken = require('../middlewares/authMiddleware');
const upload = require('../middlewares/upload');

// Get own profile
router.get('/me', verifyToken, getMyProfile);

// Update own profile with optional image
router.put('/update', verifyToken, upload.single('profileImage'), updateMyProfile);

module.exports = router;
