const express = require('express');
const router = express.Router();
const { createCampaign, getMyCampaigns, updateCampaign, deleteCampaign } = require('../controllers/campaignController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createCampaign);
router.get('/my', protect, getMyCampaigns);
router.put('/:id', protect, updateCampaign);
router.delete('/:id', protect, deleteCampaign);

module.exports = router;