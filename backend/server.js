const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

const connectDB = require('./config/db');

// Database connection
connectDB();

const path = require('path');

// Routes
const bookRoutes = require('./routes/bookRoutes');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const orderRoutes = require('./routes/orderRoutes');

app.use('/api/books', bookRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);

// Static files (Serve the frontend)
let publicPath = path.join(__dirname, 'public');
if (!require('fs').existsSync(publicPath)) {
    publicPath = path.join(__dirname, '../frontend');
}
app.use(express.static(publicPath));

// Health check
app.get('/health', (req, res) => {
  res.send('API is running...');
});

// Fallback to index.html for SPA-like experience or basic static serving
app.get('*', (req, res) => {
    res.sendFile(path.join(publicPath, 'index.html'));
});

// Server listener
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
