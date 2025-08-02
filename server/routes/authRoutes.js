const express = require('express');
const router = express.Router();

const {
  register,
  login,
  refreshToken,
  verifyEmail,
  forgotPassword,
  resetPassword,
  googleLogin, // ✅ Added Google Login Controller
} = require('../controllers/authController');

const upload = require('../middlewares/upload');

// 🔐 Auth Routes
router.post('/register', register);
router.post('/login', login);
router.post('/google-login', googleLogin); // ✅ Google Login Route
router.get('/refresh-token', refreshToken);
router.get('/verify-email/:token', verifyEmail);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password/:token', resetPassword);

module.exports = router;
