const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');

// Get all admins (admin only)
const getAllAdmins = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    
    const query = search ? {
      $or: [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ]
    } : {};

    const admins = await Admin.find(query)
      .select('-password')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const formattedAdmins = admins.map(admin => ({
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      permissions: admin.permissions,
      isActive: admin.isActive,
      created_at: admin.createdAt,
      updated_at: admin.updatedAt
    }));

    res.json(formattedAdmins);
  } catch (error) {
    console.error('Get admins error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

// Get admin by ID (admin only)
const getAdminById = async (req, res) => {
  try {
    const { admin_id } = req.params;

    const admin = await Admin.findById(admin_id).select('-password');
    if (!admin) {
      return res.status(404).json({ detail: 'Admin not found' });
    }

    res.json({
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      permissions: admin.permissions,
      isActive: admin.isActive,
      mobile: admin.mobile,
      address: admin.address,
      twitterLink: admin.twitterLink,
      linkedinLink: admin.linkedinLink,
      fbLink: admin.fbLink,
      instaLink: admin.instaLink,
      youtubeLink: admin.youtubeLink,
      experienceInYear: admin.experienceInYear,
      completeProjectNumbers: admin.completeProjectNumbers,
      happyClientNumbers: admin.happyClientNumbers,
      created_at: admin.createdAt,
      updated_at: admin.updatedAt
    });
  } catch (error) {
    console.error('Get admin error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

// Create admin (admin only)
const createAdmin = async (req, res) => {
  try {
    const { name, email, password, permissions = [] } = req.body;

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({ detail: 'Admin already exists with this email' });
    }

    const admin = new Admin({
      name,
      email,
      password,
      permissions
    });

    await admin.save();

    res.status(201).json({
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      permissions: admin.permissions,
      isActive: admin.isActive,
      created_at: admin.createdAt,
      updated_at: admin.updatedAt
    });
  } catch (error) {
    console.error('Create admin error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

// Update admin (admin only)
const updateAdmin = async (req, res) => {
  try {
    const { admin_id } = req.params;
    const { 
      name, 
      email, 
      permissions, 
      isActive, 
      mobile, 
      address, 
      twitterLink, 
      linkedinLink, 
      fbLink, 
      instaLink, 
      youtubeLink, 
      experienceInYear, 
      completeProjectNumbers, 
      happyClientNumbers 
    } = req.body;

    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (permissions) updateData.permissions = permissions;
    if (typeof isActive === 'boolean') updateData.isActive = isActive;
    if (mobile !== undefined) updateData.mobile = mobile;
    if (address !== undefined) updateData.address = address;
    if (twitterLink !== undefined) updateData.twitterLink = twitterLink;
    if (linkedinLink !== undefined) updateData.linkedinLink = linkedinLink;
    if (fbLink !== undefined) updateData.fbLink = fbLink;
    if (instaLink !== undefined) updateData.instaLink = instaLink;
    if (youtubeLink !== undefined) updateData.youtubeLink = youtubeLink;
    if (experienceInYear !== undefined) updateData.experienceInYear = experienceInYear;
    if (completeProjectNumbers !== undefined) updateData.completeProjectNumbers = completeProjectNumbers;
    if (happyClientNumbers !== undefined) updateData.happyClientNumbers = happyClientNumbers;

    const admin = await Admin.findByIdAndUpdate(
      admin_id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    if (!admin) {
      return res.status(404).json({ detail: 'Admin not found' });
    }

    res.json({
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      permissions: admin.permissions,
      isActive: admin.isActive,
      mobile: admin.mobile,
      address: admin.address,
      twitterLink: admin.twitterLink,
      linkedinLink: admin.linkedinLink,
      fbLink: admin.fbLink,
      instaLink: admin.instaLink,
      youtubeLink: admin.youtubeLink,
      experienceInYear: admin.experienceInYear,
      completeProjectNumbers: admin.completeProjectNumbers,
      happyClientNumbers: admin.happyClientNumbers,
      created_at: admin.createdAt,
      updated_at: admin.updatedAt
    });
  } catch (error) {
    console.error('Update admin error:', error);
    if (error.code === 11000) {
      return res.status(400).json({ detail: 'Email already exists' });
    }
    res.status(500).json({ detail: 'Server error' });
  }
};

// Delete admin (admin only)
const deleteAdmin = async (req, res) => {
  try {
    const { admin_id } = req.params;

    // Prevent admin from deleting themselves
    if (req.user._id.toString() === admin_id) {
      return res.status(400).json({ detail: 'Cannot delete your own account' });
    }

    const admin = await Admin.findById(admin_id);
    if (!admin) {
      return res.status(404).json({ detail: 'Admin not found' });
    }

    await Admin.findByIdAndDelete(admin_id);

    // Return 204 No Content as per FastAPI original
    res.status(204).send();
  } catch (error) {
    console.error('Delete admin error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

module.exports = {
  getAllAdmins,
  getAdminById,
  createAdmin,
  updateAdmin,
  deleteAdmin
};