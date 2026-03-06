const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const {
  createSession,
  getUserSessions,
  updateSession,
} = require('../controllers/sessionController');

// Create session
router.post('/', protect, createSession);

// Get user's sessions
router.get('/', protect, getUserSessions);

// Update session
router.put('/:id', protect, updateSession);

module.exports = router;
