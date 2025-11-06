const express = require('express');
const { authenticateToken, adminOnly, optionalAuth } = require('../middleware/auth');
const { validateProduct } = require('../middleware/validation');
const { productUpload } = require('../config/cloudinary');
const { 
  getAllProducts, 
  getProductById, 
  createProduct, 
  updateProduct, 
  deleteProduct 
} = require('../controllers/productController');

const router = express.Router();

// Get all products (public)
router.get('/get_all', optionalAuth, getAllProducts);

// Get product by ID (public) - Fixed route path to match FastAPI
router.get('/get_by_id/:product_id', optionalAuth, getProductById);

// Create product (admin only)
router.post('/post', 
  authenticateToken, 
  adminOnly, 
  (req, res, next) => {
    // Make image upload optional
    productUpload.single('image')(req, res, (err) => {
      if (err && err.code !== 'LIMIT_UNEXPECTED_FILE') {
        return next(err);
      }
      next();
    });
  },
  validateProduct,
  createProduct
);

// Update product (admin only)
router.put('/update/:product_id', 
  authenticateToken, 
  adminOnly, 
  productUpload.single('image'),
  validateProduct,
  updateProduct
);

// Delete product (admin only)
router.delete('/delete/:product_id', authenticateToken, adminOnly, deleteProduct);

module.exports = router;