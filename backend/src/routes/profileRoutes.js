const express = require('express');
const router = express.Router();
const { getMyProfile, createOrUpdateProfile, getInfluencerProfileById, getAllInfluencers } = require('../controllers/profileController');
const { protect } = require('../middleware/authMiddleware');

router.get('/my', protect, getMyProfile);
router.post('/save', protect, createOrUpdateProfile);
router.get('/all', protect, getAllInfluencers);
router.get('/:userId', protect, getInfluencerProfileById);

module.exports = router;