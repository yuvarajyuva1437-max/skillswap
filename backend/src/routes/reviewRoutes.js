const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const {
  createReview,
  getUserReviews,
} = require('../controllers/reviewController');

// Create review
router.post('/', protect, createReview);

// Get user reviews
router.get('/user/:userId', getUserReviews);

module.exports = router;
