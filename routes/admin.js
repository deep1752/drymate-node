const express = require('express');
const { authenticateToken, adminOnly } = require('../middleware/auth');
const { body } = require('express-validator');
const { handleValidationErrors } = require('../middleware/validation');
const {
  getAllAdmins,
  getAdminById,
  createAdmin,
  updateAdmin,
  deleteAdmin
} = require('../controllers/adminController');

const router = express.Router();

// Get all admins (admin only) - Fixed route to match FastAPI
router.get('/get_all', authenticateToken, adminOnly, getAllAdmins);

// Get admin by ID (admin only)
router.get('/get_by_id/:admin_id', authenticateToken, adminOnly, getAdminById);

// Create admin (admin only)
router.post('/post',
  authenticateToken,
  adminOnly,
  [
    body('name')
      .trim()
      .isLength({ min: 1, max: 100 })
      .withMessage('Name must be between 1 and 100 characters'),
    body('email')
      .isEmail()
      .normalizeEmail()
      .withMessage('Please provide a valid email'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters long'),
    body('permissions')
      .optional()
      .isArray()
      .withMessage('Permissions must be an array')
  ],
  handleValidationErrors,
  createAdmin
);

// Update admin (admin only)
router.put('/update/:admin_id',
  authenticateToken,
  adminOnly,
  [
    body('name')
      .optional()
      .trim()
      .isLength({ min: 1, max: 100 })
      .withMessage('Name must be between 1 and 100 characters'),
    body('email')
      .optional()
      .isEmail()
      .normalizeEmail()
      .withMessage('Please provide a valid email'),
    body('permissions')
      .optional()
      .isArray()
      .withMessage('Permissions must be an array'),
    body('isActive')
      .optional()
      .isBoolean()
      .withMessage('isActive must be a boolean')
  ],
  handleValidationErrors,
  updateAdmin
);

// Delete admin (admin only)
router.delete('/delete/:admin_id', authenticateToken, adminOnly, deleteAdmin);

module.exports = router;