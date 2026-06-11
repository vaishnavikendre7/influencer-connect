const express = require('express');
const router = express.Router();
const { createContract, getMyContracts, getContractById, signContract } = require('../controllers/contractController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createContract);
router.get('/my', protect, getMyContracts);
router.get('/:id', protect, getContractById);
router.put('/sign/:id', protect, signContract);

module.exports = router;