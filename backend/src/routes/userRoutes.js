const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const {
  getAllUsers,
  getUserById,
  updateUser,
  searchUsersBySkills,
} = require('../controllers/userController');

// Get all users
router.get('/', getAllUsers);

// Search users by skills
router.get('/search', searchUsersBySkills);

// Get user by ID
router.get('/:id', getUserById);

// Update user (protected)
router.put('/:id', protect, updateUser);

module.exports = router;
