const express = require('express');
const router = express.Router();
const User = require('../models/User');
const authMiddleware = require('../middleware/authMiddleware');

// @route   GET /api/users/college/:college
// @desc    Get all users from a specific college (excluding the current user)
// @access  Private
router.get('/college/:college', authMiddleware, async (req, res) => {
  try {
    const collegeName = req.params.college;

    const users = await User.find({
      college: { $regex: new RegExp(`^${collegeName}$`, 'i') },

      _id: { $ne: req.user.id } // Exclude the current user
    }).select('-password'); // Don't send password field

    res.status(200).json(users);
  } catch (err) {
    console.error('Error fetching users by college:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
