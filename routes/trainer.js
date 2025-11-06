const express = require('express');
const { authenticateToken, adminOnly, optionalAuth } = require('../middleware/auth');
const { validateTrainer } = require('../middleware/validation');
const { trainerUpload } = require('../config/cloudinary');
const { 
  getAllTrainers, 
  getTrainerById, 
  createTrainer, 
  updateTrainer, 
  deleteTrainer 
} = require('../controllers/trainerController');

const router = express.Router();

// Get all trainers (public)
router.get('/get_all', optionalAuth, getAllTrainers);

// Get trainer by ID (public)
router.get('/get_by_id/:trainer_id', optionalAuth, getTrainerById);

// Create trainer (admin only)
router.post('/', 
  authenticateToken, 
  adminOnly, 
  trainerUpload.single('image'),
  validateTrainer,
  createTrainer
);

// Update trainer (admin only)
router.put('/update/:trainer_id', 
  authenticateToken, 
  adminOnly, 
  trainerUpload.single('image'),
  validateTrainer,
  updateTrainer
);

// Delete trainer (admin only)
router.delete('/delete/:trainer_id', authenticateToken, adminOnly, deleteTrainer);

module.exports = router;