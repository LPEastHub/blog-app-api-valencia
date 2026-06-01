const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Initialize Express
const app = express();

// Middleware
app.use(cors()); // Allows frontend to bypass CORS errors
app.use(express.json()); // Allows Express to read JSON data from the frontend
app.use(express.urlencoded({ extended: true }));

// Database Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB successfully!'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Basic Health Check Route
app.get('/', (req, res) => {
    res.send('Blog API is running!');
});

// Import the routes
const userRoutes = require('./routes/user');
const postRoutes = require('./routes/post');

// Define the base path for your endpoints
app.use('/users', userRoutes);
app.use('/posts', postRoutes);

// Start the Server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});

