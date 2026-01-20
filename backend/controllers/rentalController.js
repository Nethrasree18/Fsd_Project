const Rental = require('../models/Rental');
const Product = require('../models/Product');

// @desc    Create new rental
// @route   POST /api/rentals
// @access  Private
const addRental = async (req, res) => {
    const { productId, startDate, endDate, totalCost } = req.body;

    if (!productId || !startDate || !endDate || !totalCost) {
        res.status(400);
        throw new Error('Please provide all rental details');
    }

    const product = await Product.findById(productId);
    if (!product) {
        res.status(404);
        throw new Error('Product not found');
    }

    if (!product.availability) {
        res.status(400);
        throw new Error('Product is currently not available for rent');
    }

    const rental = new Rental({
        user: req.user._id,
        product: productId,
        startDate,
        endDate,
        totalCost,
    });

    const createdRental = await rental.save();

    // Update product availability if needed (or manage it separately)
    // For simplicity, we just keep it as is or mark as rented
    // product.availability = false;
    // await product.save();

    res.status(201).json(createdRental);
};

// @desc    Get rental by ID
// @route   GET /api/rentals/:id
// @access  Private
const getRentalById = async (req, res) => {
    const rental = await Rental.findById(req.params.id)
        .populate('user', 'name email')
        .populate('product', 'name pricePerDay images');

    if (rental) {
        res.json(rental);
    } else {
        res.status(404);
        throw new Error('Rental not found');
    }
};

// @desc    Get logged in user rentals
// @route   GET /api/rentals/myrentals
// @access  Private
const getMyRentals = async (req, res) => {
    const rentals = await Rental.find({ user: req.user._id }).populate('product', 'name pricePerDay images');
    res.json(rentals);
};

// @desc    Get all rentals
// @route   GET /api/rentals
// @access  Private/Admin
const getRentals = async (req, res) => {
    const rentals = await Rental.find({}).populate('user', 'id name').populate('product', 'name');
    res.json(rentals);
};

// @desc    Update rental status
// @route   PUT /api/rentals/:id/status
// @access  Private/Admin
const updateRentalStatus = async (req, res) => {
    const rental = await Rental.findById(req.params.id);

    if (rental) {
        rental.status = req.body.status || rental.status;
        const updatedRental = await rental.save();
        res.json(updatedRental);
    } else {
        res.status(404);
        throw new Error('Rental not found');
    }
};

module.exports = {
    addRental,
    getRentalById,
    getMyRentals,
    getRentals,
    updateRentalStatus,
};
