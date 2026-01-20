const mongoose = require('mongoose');

const productSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        category: {
            type: String,
            required: true,
            enum: ['Furniture', 'Electronics'],
        },
        description: {
            type: String,
            required: true,
        },
        pricePerDay: {
            type: Number,
            required: true,
            default: 0,
        },
        images: [
            {
                type: String,
                required: true,
            },
        ],
        availability: {
            type: Boolean,
            required: true,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
