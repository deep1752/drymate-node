const express = require('express');
const { authenticateToken, adminOnly } = require('../middleware/auth');
const { body } = require('express-validator');
const { handleValidationErrors } = require('../middleware/validation');
const {
  getProfile,
  updateUser,
  updatePassword,
  getAllUsers,
  getUserById,
  deleteUser
} = require('../controllers/userController');

const router = express.Router();

// Get current user profile
router.get('/profile', authenticateToken, getProfile);

// Update user profile
router.put('/update/:user_id', authenticateToken, updateUser);

// Update password
router.put('/update-password/:user_id',
  authenticateToken,
  [
    body('new_password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters long'),
    body('current_password')
      .optional()
      .isLength({ min: 1 })
      .withMessage('Current password cannot be empty'),
  ],
  handleValidationErrors,
  updatePassword
);

// Get all users (admin only)
router.get('/', authenticateToken, adminOnly, getAllUsers);

// Get user by ID
router.get('/get/:user_id', authenticateToken, getUserById);

// Delete user (admin only)
router.delete('/delete/:user_id', authenticateToken, adminOnly, deleteUser);

module.exports = router;