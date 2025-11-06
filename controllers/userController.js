const bcrypt = require('bcryptjs');
const User = require('../models/User');

// Get current user profile
const getProfile = async (req, res) => {
  try {
    res.json({
      id: req.user._id,
      firstName: req.user.firstName,
      lastName: req.user.lastName,
      email: req.user.email,
      mobile: req.user.mobile,
      age: req.user.age,
      gender: req.user.gender,
      role: req.user.role,
      createdAt: req.user.createdAt,
      updatedAt: req.user.updatedAt
    });
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

// Update user profile
const updateUser = async (req, res) => {
  try {
    const { user_id } = req.params;
    const { firstName, lastName, mobile, age, gender } = req.body;

    // Check if user can update this profile (own profile or admin)
    if (req.user._id.toString() !== user_id && req.user.role !== 'admin') {
      return res.status(403).json({ detail: 'Not authorized to update this profile' });
    }

    const user = await User.findByIdAndUpdate(
      user_id,
      { firstName, lastName, mobile, age, gender },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ detail: 'User not found' });
    }

    res.json({
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      mobile: user.mobile,
      age: user.age,
      gender: user.gender,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    });
  } catch (error) {
    console.error('Update profile error:', error);
    if (error.code === 11000) {
      return res.status(400).json({ detail: 'Mobile number already exists' });
    }
    res.status(500).json({ detail: 'Server error' });
  }
};

// Update password
const updatePassword = async (req, res) => {
  try {
    const { user_id } = req.params;
    const { current_password, new_password } = req.body;

    // Check if user can update this password (own profile or admin)
    if (req.user._id.toString() !== user_id && req.user.role !== 'admin') {
      return res.status(403).json({ detail: 'Not authorized to update this password' });
    }

    const user = await User.findById(user_id);
    if (!user) {
      return res.status(404).json({ detail: 'User not found' });
    }

    // If not admin updating someone else's password, verify current password
    if (req.user._id.toString() === user_id) {
      if (!current_password) {
        return res.status(400).json({ detail: 'Current password is required' });
      }

      const isCurrentPasswordValid = await user.comparePassword(current_password);
      if (!isCurrentPasswordValid) {
        return res.status(400).json({ detail: 'Current password is incorrect' });
      }
    }

    // Hash new password
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(new_password, salt);

    user.password = hashedPassword;
    await user.save();

    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    console.error('Update password error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

// Get all users (admin only)
const getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    
    const query = search ? {
      $or: [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ]
    } : {};

    const users = await User.find(query)
      .select('-password')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const formattedUsers = users.map(user => ({
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      mobile: user.mobile,
      age: user.age,
      gender: user.gender,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    }));

    res.json(formattedUsers);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

// Get user by ID
const getUserById = async (req, res) => {
  try {
    const { user_id } = req.params;

    // Check if user can view this profile (own profile or admin)
    if (req.user._id.toString() !== user_id && req.user.role !== 'admin') {
      return res.status(403).json({ detail: 'Not authorized to view this profile' });
    }

    const user = await User.findById(user_id).select('-password');
    if (!user) {
      return res.status(404).json({ detail: 'User not found' });
    }

    res.json({
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      mobile: user.mobile,
      age: user.age,
      gender: user.gender,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

// Delete user (admin only)
const deleteUser = async (req, res) => {
  try {
    const { user_id } = req.params;

    const user = await User.findByIdAndDelete(user_id);
    if (!user) {
      return res.status(404).json({ detail: 'User not found' });
    }

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

module.exports = {
  getProfile,
  updateUser,
  updatePassword,
  getAllUsers,
  getUserById,
  deleteUser
};