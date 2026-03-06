const Session = require('../models/Session');
const SkillMatch = require('../models/SkillMatch');

// @desc    Create a session
// @route   POST /api/sessions
// @access  Private
exports.createSession = async (req, res) => {
  try {
    const { skillMatchId, startTime, endTime, notes } = req.body;

    const skillMatch = await SkillMatch.findById(skillMatchId);

    if (!skillMatch) {
      return res.status(404).json({ success: false, message: 'Skill match not found' });
    }

    // Check if user is part of the match
    if (
      req.user.id !== skillMatch.requester.toString() &&
      req.user.id !== skillMatch.recipient.toString()
    ) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const session = new Session({
      skillMatch: skillMatchId,
      teacher: skillMatch.requester,
      learner: skillMatch.recipient,
      skill: skillMatch.skillBeingTaught.skillName,
      startTime,
      endTime,
      notes,
    });

    await session.save();

    res.status(201).json({
      success: true,
      data: session,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user's sessions
// @route   GET /api/sessions
// @access  Private
exports.getUserSessions = async (req, res) => {
  try {
    const sessions = await Session.find({
      $or: [
        { teacher: req.user.id },
        { learner: req.user.id },
      ],
    })
      .populate('teacher', 'name email')
      .populate('learner', 'name email')
      .populate('skillMatch')
      .sort({ startTime: -1 });

    res.status(200).json({
      success: true,
      data: sessions,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update session status
// @route   PUT /api/sessions/:id
// @access  Private
exports.updateSession = async (req, res) => {
  try {
    const { status } = req.body;

    let session = await Session.findById(req.params.id);

    if (!session) {
      return res.status(404).json({ success: false, message: 'Session not found' });
    }

    // Check if user is part of the session
    if (
      req.user.id !== session.teacher.toString() &&
      req.user.id !== session.learner.toString()
    ) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    if (status) session.status = status;

    await session.save();

    res.status(200).json({
      success: true,
      data: session,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
