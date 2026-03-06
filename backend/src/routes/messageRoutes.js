const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const {
  createConversation,
  sendMessage,
  getMessages,
  getConversations,
} = require('../controllers/messageController');

// Create or get conversation
router.post('/conversation', protect, createConversation);

// Get user's conversations
router.get('/', protect, getConversations);

// Send message
router.post('/', protect, sendMessage);

// Get conversation messages
router.get('/:conversationId', protect, getMessages);

module.exports = router;
