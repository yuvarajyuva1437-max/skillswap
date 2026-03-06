const SkillMatch = require('../models/SkillMatch');
const User = require('../models/User');

// Calculate compatibility score
const calculateCompatibility = (user1, user2, skillTaught, skillLearned) => {
  let score = 0;

  // Check if user1 teaches the skill that user2 wants to learn
  const teaches = user1.skillsToTeach.find(s => 
    s.skillName.toLowerCase() === skillTaught.toLowerCase()
  );

  const wants = user2.skillsToLearn.find(s => 
    s.skillName.toLowerCase() === skillLearned.toLowerCase()
  );

  if (teaches && wants) {
    score += 40; // Base score for matching skills
    
    // Add points based on experience level
    if (teaches.experienceLevel === 'expert') score += 20;
    else if (teaches.experienceLevel === 'advanced') score += 15;
    else if (teaches.experienceLevel === 'intermediate') score += 10;

    // Add points based on priority
    if (wants.priority === 'high') score += 25;
    else if (wants.priority === 'medium') score += 15;
    else score += 5;
  }

  return Math.min(score, 100);
};

// @desc    Find matches for a user
// @route   GET /api/matches/recommendations/:userId
// @access  Private
exports.getRecommendations = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const potentialMatches = [];

    // Find users who teach what this user wants to learn
    for (const skillToLearn of user.skillsToLearn) {
      const teachers = await User.find({
        'skillsToTeach.skillName': { $regex: skillToLearn.skillName, $options: 'i' },
        _id: { $ne: user._id },
        isActive: true,
      });

      for (const teacher of teachers) {
        // Find if teacher also wants to learn something this user teaches
        const compatibility = calculateCompatibility(
          teacher,
          user,
          skillToLearn.skillName,
          skillToLearn.skillName
        );

        potentialMatches.push({
          user: teacher,
          skill: skillToLearn.skillName,
          compatibility,
        });
      }
    }

    // Sort by compatibility score
    potentialMatches.sort((a, b) => b.compatibility - a.compatibility);

    res.status(200).json({
      success: true,
      count: potentialMatches.length,
      data: potentialMatches.slice(0, 10), // Return top 10 matches
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Send skill exchange request
// @route   POST /api/matches/request
// @access  Private
exports.sendSkillRequest = async (req, res) => {
  try {
    const { recipientId, skillBeingTaught, skillBeingLearned, message } = req.body;

    const requester = await User.findById(req.user.id);
    const recipient = await User.findById(recipientId);

    if (!requester || !recipient) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Calculate compatibility
    const compatibility = calculateCompatibility(
      requester,
      recipient,
      skillBeingTaught,
      skillBeingLearned
    );

    const skillMatch = new SkillMatch({
      requester: req.user.id,
      recipient: recipientId,
      skillBeingTaught: {
        skillName: skillBeingTaught,
      },
      skillBeingLearned,
      compatibilityScore: compatibility,
      message,
    });

    await skillMatch.save();

    res.status(201).json({
      success: true,
      data: skillMatch,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Respond to skill request
// @route   PUT /api/matches/:id/respond
// @access  Private
exports.respondToRequest = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['accepted', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    let skillMatch = await SkillMatch.findById(req.params.id);

    if (!skillMatch) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }

    // Check if user is the recipient
    if (skillMatch.recipient.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    skillMatch.status = status;
    skillMatch.respondedAt = Date.now();

    await skillMatch.save();

    res.status(200).json({
      success: true,
      data: skillMatch,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user's skill requests
// @route   GET /api/matches/requests
// @access  Private
exports.getUserRequests = async (req, res) => {
  try {
    const received = await SkillMatch.find({ recipient: req.user.id })
      .populate('requester', 'name email profilePicture')
      .sort({ sentAt: -1 });

    const sent = await SkillMatch.find({ requester: req.user.id })
      .populate('recipient', 'name email profilePicture')
      .sort({ sentAt: -1 });

    res.status(200).json({
      success: true,
      data: {
        received,
        sent,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
