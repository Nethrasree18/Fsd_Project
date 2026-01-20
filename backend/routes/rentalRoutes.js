const express = require('express');
const router = express.Router();
const {
    addRental,
    getRentalById,
    getMyRentals,
    getRentals,
    updateRentalStatus,
} = require('../controllers/rentalController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/', protect, addRental);
router.get('/myrentals', protect, getMyRentals);
router.get('/:id', protect, getRentalById);
router.get('/', protect, admin, getRentals);
router.put('/:id/status', protect, admin, updateRentalStatus);

module.exports = router;
