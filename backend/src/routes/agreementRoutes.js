const express = require('express');
const router = express.Router();
const { createAgreement, getMyAgreements, signAgreement, getAgreementById } = require('../controllers/agreementController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createAgreement);
router.get('/my', protect, getMyAgreements);
router.get('/:id', protect, getAgreementById);
router.put('/sign/:id', protect, signAgreement);

module.exports = router;