const Review = require('../models/Review');
const User = require('../models/User');

// @desc    Create a review
// @route   POST /api/reviews
// @access  Private
exports.createReview = async (req, res) => {
  try {
    const { sessionId, revieweeId, teachingQuality, communication, reliability, comment } = req.body;

    // Check if review already exists
    const existingReview = await Review.findOne({
      session: sessionId,
      reviewer: req.user.id,
    });

    if (existingReview) {
      return res.status(400).json({ success: false, message: 'You have already reviewed this session' });
    }

    const review = new Review({
      session: sessionId,
      reviewer: req.user.id,
      reviewee: revieweeId,
      teachingQuality,
      communication,
      reliability,
      comment,
    });

    await review.save();

    // Update user rating
    const reviews = await Review.find({ reviewee: revieweeId });
    const avgRating = (
      reviews.reduce((acc, r) => acc + (r.teachingQuality + r.communication + r.reliability) / 3, 0) /
      reviews.length
    ).toFixed(1);

    await User.findByIdAndUpdate(revieweeId, {
      'rating.average': avgRating,
      'rating.count': reviews.length,
    });

    res.status(201).json({
      success: true,
      data: review,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get reviews for a user
// @route   GET /api/reviews/user/:userId
// @access  Public
exports.getUserReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ reviewee: req.params.userId })
      .populate('reviewer', 'name profilePicture')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
