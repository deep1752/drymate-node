const express = require('express');
const { authenticateToken, adminOnly } = require('../middleware/auth');
const { validateContact } = require('../middleware/validation');
const { 
  createContact, 
  getAllContacts, 
  getContactById, 
  updateContact, 
  deleteContact 
} = require('../controllers/contactController');

const router = express.Router();

// Create contact message (public)
router.post('/post', validateContact, createContact);

// Get all contact messages (admin only)
router.get('/get', authenticateToken, adminOnly, getAllContacts);

// Get contact by ID (admin only)
router.get('/get/:contact_id', authenticateToken, adminOnly, getContactById);

// Update contact status (admin only)
router.put('/update/:contact_id', authenticateToken, adminOnly, updateContact);

// Delete contact message (admin only)
router.delete('/delete/:contact_id', authenticateToken, adminOnly, deleteContact);

module.exports = router;