const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const {
  getRecommendations,
  sendSkillRequest,
  respondToRequest,
  getUserRequests,
} = require('../controllers/matchController');

// Get recommendations for a user
router.get('/recommendations/:userId', getRecommendations);

// Get user's requests
router.get('/requests', protect, getUserRequests);

// Send skill exchange request
router.post('/request', protect, sendSkillRequest);

// Respond to request
router.put('/:id/respond', protect, respondToRequest);

module.exports = router;
