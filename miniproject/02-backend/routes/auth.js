const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const auth = require('../middleware/auth');

// Public routes
router.post('/register', authController.register);
router.post('/login', authController.login);

// Protected routes
router.get('/profile', auth, authController.getProfile);
router.get('/users', auth, authController.getAllUsers);
router.put('/users/:id/toggle-status', auth, authController.toggleUserStatus);

module.exports = router;
