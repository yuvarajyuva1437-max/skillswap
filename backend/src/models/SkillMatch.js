const mongoose = require('mongoose');

const skillMatchSchema = new mongoose.Schema(
  {
    requester: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    skillBeingTaught: {
      skillName: String,
      experienceLevel: String,
    },
    skillBeingLearned: String,
    compatibilityScore: {
      type: Number,
      min: 0,
      max: 100,
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected', 'completed'],
      default: 'pending',
    },
    message: String,
    sentAt: {
      type: Date,
      default: Date.now,
    },
    respondedAt: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model('SkillMatch', skillMatchSchema);
