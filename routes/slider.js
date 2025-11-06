const express = require('express');
const { authenticateToken, adminOnly, optionalAuth } = require('../middleware/auth');
const { validateSlider } = require('../middleware/validation');
const { sliderUpload } = require('../config/cloudinary');
const { 
  getAllSliders, 
  getSliderById, 
  createSlider, 
  updateSlider, 
  deleteSlider 
} = require('../controllers/sliderController');

const router = express.Router();

// Get all sliders (public)
router.get('/get', optionalAuth, getAllSliders);

// Get slider by ID (public)
router.get('/get/:slider_id', optionalAuth, getSliderById);

// Create slider (admin only)
router.post('/post', 
  authenticateToken, 
  adminOnly, 
  sliderUpload.single('image'),
  validateSlider,
  createSlider
);

// Update slider (admin only)
router.put('/update/:slider_id', 
  authenticateToken, 
  adminOnly, 
  sliderUpload.single('image'),
  validateSlider,
  updateSlider
);

// Delete slider (admin only)
router.delete('/delete/:slider_id', authenticateToken, adminOnly, deleteSlider);

module.exports = router;