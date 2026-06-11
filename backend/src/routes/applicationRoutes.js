const express = require('express');
const router = express.Router();
const { getAllCampaigns, applyToCampaign, getMyApplications, getCampaignApplicants, updateApplicationStatus } = require('../controllers/applicationController');
const { protect } = require('../middleware/authMiddleware');

router.get('/campaigns', protect, getAllCampaigns);
router.post('/apply', protect, applyToCampaign);
router.get('/my-applications', protect, getMyApplications);
router.get('/applicants/:campaignId', protect, getCampaignApplicants);
router.put('/status/:id', protect, updateApplicationStatus);

module.exports = router;