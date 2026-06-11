const express = require('express');
const router = express.Router();
const { createPayment, getPayments, getCampaignPayments } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

router.post('/release', protect, createPayment);
router.get('/my', protect, getPayments);
router.get('/:campaignId', protect, getCampaignPayments);

module.exports = router;