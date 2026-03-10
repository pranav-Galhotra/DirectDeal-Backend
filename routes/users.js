const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Listing = require('../models/Listing');
const { protect } = require('../middleware/auth');

// @route   GET /api/users/saved
// @desc    Get saved properties
// @access  Private
router.get('/saved', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('savedProperties');
    res.json({ success: true, savedProperties: user.savedProperties });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/users/save/:listingId
// @desc    Save or unsave a property
// @access  Private
router.post('/save/:listingId', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const listingId = req.params.listingId;

    const isSaved = user.savedProperties.includes(listingId);

    if (isSaved) {
      // Remove from saved
      user.savedProperties = user.savedProperties.filter(id => id.toString() !== listingId);
      await user.save();
      res.json({ success: true, message: 'Property removed from saved', saved: false });
    } else {
      // Add to saved
      user.savedProperties.push(listingId);
      await user.save();
      res.json({ success: true, message: 'Property saved!', saved: true });
    }

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/users/profile
// @desc    Get user profile
// @access  Private
router.get('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    const listingsCount = await Listing.countDocuments({ owner: req.user.id });

    res.json({
      success: true,
      user,
      stats: {
        totalListings: listingsCount,
        savedProperties: user.savedProperties.length
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
