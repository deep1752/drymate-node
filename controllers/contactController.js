const Contact = require('../models/Contact');

// Create contact message (public)
const createContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    const contactData = {
      name,
      email,
      subject,
      message
    };

    const contact = new Contact(contactData);
    await contact.save();

    res.status(201).json({
      id: contact._id,
      name: contact.name,
      email: contact.email,
      subject: contact.subject,
      message: contact.message,
      status: contact.status,
      created_at: contact.createdAt,
      updated_at: contact.updatedAt
    });
  } catch (error) {
    console.error('Create contact error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

// Get all contact messages (admin only)
const getAllContacts = async (req, res) => {
  try {
    const { page = 1, limit = 10, status = '', search = '' } = req.query;
    
    const query = {
      ...(status && { status }),
      ...(search && {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
          { subject: { $regex: search, $options: 'i' } }
        ]
      })
    };

    const contacts = await Contact.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const formattedContacts = contacts.map(contact => ({
      id: contact._id,
      name: contact.name,
      email: contact.email,
      subject: contact.subject,
      message: contact.message,
      status: contact.status,
      created_at: contact.createdAt,
      updated_at: contact.updatedAt
    }));

    res.json(formattedContacts);
  } catch (error) {
    console.error('Get contacts error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

// Get contact by ID (admin only)
const getContactById = async (req, res) => {
  try {
    const { contact_id } = req.params;

    const contact = await Contact.findById(contact_id);
    if (!contact) {
      return res.status(404).json({ detail: 'Contact message not found' });
    }

    res.json({
      id: contact._id,
      name: contact.name,
      email: contact.email,
      subject: contact.subject,
      message: contact.message,
      status: contact.status,
      created_at: contact.createdAt,
      updated_at: contact.updatedAt
    });
  } catch (error) {
    console.error('Get contact error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

// Update contact status (admin only)
const updateContact = async (req, res) => {
  try {
    const { contact_id } = req.params;
    const { status } = req.body;

    if (!['pending', 'read', 'replied'].includes(status)) {
      return res.status(400).json({ detail: 'Invalid status' });
    }

    const contact = await Contact.findByIdAndUpdate(
      contact_id,
      { status },
      { new: true, runValidators: true }
    );

    if (!contact) {
      return res.status(404).json({ detail: 'Contact message not found' });
    }

    res.json({
      id: contact._id,
      name: contact.name,
      email: contact.email,
      subject: contact.subject,
      message: contact.message,
      status: contact.status,
      created_at: contact.createdAt,
      updated_at: contact.updatedAt
    });
  } catch (error) {
    console.error('Update contact error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

// Delete contact message (admin only)
const deleteContact = async (req, res) => {
  try {
    const { contact_id } = req.params;

    const contact = await Contact.findByIdAndDelete(contact_id);
    if (!contact) {
      return res.status(404).json({ detail: 'Contact message not found' });
    }

    res.json({ detail: 'Contact message deleted successfully' });
  } catch (error) {
    console.error('Delete contact error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

module.exports = {
  createContact,
  getAllContacts,
  getContactById,
  updateContact,
  deleteContact
};