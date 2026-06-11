const express = require('express');
const router = express.Router();
const { initProgress, getProgress, updateStage } = require('../controllers/progressController');
const { protect } = require('../middleware/authMiddleware');

router.post('/init', protect, initProgress);
router.get('/:campaignId/:influencerId', protect, getProgress);
router.put('/:id', protect, updateStage);

module.exports = router;