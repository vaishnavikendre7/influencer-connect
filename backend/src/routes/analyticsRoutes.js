const express = require('express');
const router = express.Router();
const { getBusinessAnalytics, getInfluencerAnalytics } = require('../controllers/analyticsController');
const { protect } = require('../middleware/authMiddleware');

router.get('/business', protect, getBusinessAnalytics);
router.get('/influencer', protect, getInfluencerAnalytics);

module.exports = router;