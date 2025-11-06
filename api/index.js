const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { ensureDBConnection } = require('../middleware/database');
require('dotenv').config();

const app = express();

// Security middleware
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// CORS middleware
app.use(cors({
  origin: '*', // Configure this for production
  credentials: true
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Ensure database connection for all requests
app.use(ensureDBConnection);

// Routes
app.use('/api/auth', require('../routes/auth'));
app.use('/api/users', require('../routes/users'));
app.use('/api/contact', require('../routes/contact'));
app.use('/api/slider', require('../routes/slider'));
app.use('/api/trainer', require('../routes/trainer'));
app.use('/api/admin', require('../routes/admin'));
app.use('/api/product', require('../routes/product'));
app.use('/api/company', require('../routes/company'));

// Root endpoint
app.get('/api', (req, res) => {
  res.json({ message: '✅ Node.js Express API is working!' });
});

app.get('/', (req, res) => {
  res.json({ message: '✅ Serverless API is running!' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

module.exports = app;