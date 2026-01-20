# MERN Stack Furniture and Electronics Rental Marketplace

A complete MERN stack application for renting furniture and electronics.

## Features

- **User Authentication**: Secure JWT-based registration and login.
- **Product Catalog**: Browse and search for furniture and electronics.
- **Rental System**: Select dates and rent items with automatic cost calculation.
- **Admin Dashboard**: Manage products, view rentals, and monitor users.
- **Responsive Design**: Modern UI built with Tailwind CSS.
- **Cart System**: Multi-item rental support.

## Tech Stack

- **Frontend**: React, Tailwind CSS, Axios, Lucide-react, Framer Motion.
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, Bcrypt.
- **State Management**: React Context API.

## Installation

### 1. Clone the repository
```bash
git clone <repository-url>
```

### 2. Setup Backend
```bash
cd backend
npm install
# Update .env file with your MongoDB URI and JWT Secret
npm run data:import  # Seed initial data
npm run dev
```

### 3. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

### Backend (`/backend/.env`)
- `PORT`: Server port (default: 5000)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT
- `NODE_ENV`: development or production

## License

MIT
