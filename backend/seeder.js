const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');
const Rental = require('./models/Rental');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const users = [
    {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'password123',
        role: 'admin',
    },
    {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        role: 'user',
    },
];

const products = [
    {
        name: 'Ergonomic Office Chair',
        category: 'Furniture',
        description: 'High-back ergonomic chair with lumbar support and adjustable armrests.',
        pricePerDay: 15,
        images: ['https://images.unsplash.com/photo-1505797149-43c00427c14a?auto=format&fit=crop&w=500&q=60'],
        availability: true,
    },
    {
        name: 'Modern Velvet Sofa',
        category: 'Furniture',
        description: 'A luxurious velvet sofa that adds style and comfort to any living room.',
        pricePerDay: 45,
        images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=500&q=60'],
        availability: true,
    },
    {
        name: 'Smart 4K LED TV - 55"',
        category: 'Electronics',
        description: 'Crisp resolution and smart features for the ultimate entertainment experience.',
        pricePerDay: 30,
        images: ['https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=500&q=60'],
        availability: true,
    },
    {
        name: 'High-End Gaming Laptop',
        category: 'Electronics',
        description: 'Powerful specs for seamless gaming and professional multitasking.',
        pricePerDay: 60,
        images: ['https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=500&q=60'],
        availability: true,
    },
];

const importData = async () => {
    try {
        await Rental.deleteMany();
        await Product.deleteMany();
        await User.deleteMany();

        const createdUsers = await User.insertMany(users);

        const adminUser = createdUsers[0]._id;

        const sampleProducts = products.map((product) => {
            return { ...product };
        });

        await Product.insertMany(sampleProducts);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Rental.deleteMany();
        await Product.deleteMany();
        await User.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
