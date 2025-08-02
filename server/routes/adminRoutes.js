// File: routes/adminRoutes.js

const express = require('express');
const router = express.Router();
const { getAllUsers, deleteUser, updateUser } = require('../controllers/adminController');
const verifyToken = require('../middlewares/authMiddleware');
const checkRole = require('../middlewares/roleMiddleware');

router.get('/users', verifyToken, checkRole('admin'), getAllUsers);
router.delete('/users/:id', verifyToken, checkRole('admin'), deleteUser);
router.put('/users/:id', verifyToken, checkRole('admin'), updateUser);

module.exports = router;
