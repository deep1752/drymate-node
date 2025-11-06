const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Admin = require('../models/Admin');
const { generateToken } = require('../middleware/auth');

// Register user
const register = async (req, res) => {
  try {
    const { firstName, lastName, email, password, mobile, age, gender, role } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ 
      $or: [{ email }, { mobile }] 
    });

    if (existingUser) {
      if (existingUser.email === email) {
        return res.status(400).json({ detail: 'Email already registered' });
      }
      if (existingUser.mobile === mobile) {
        return res.status(400).json({ detail: 'Mobile number already registered' });
      }
    }

    // Create new user
    const user = new User({
      firstName,
      lastName,
      email,
      password,
      mobile,
      age,
      gender,
      role: role || 'customer'
    });

    await user.save();

    // Generate token
    const token = generateToken(user._id);

    res.status(201).json({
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
    console.error('Registration error:', error);
    res.status(500).json({ detail: 'Server error during registration' });
  }
};

// Login user
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    let user = await User.findOne({ email });
    let isAdmin = false;

    // If not found in users, check admins
    if (!user) {
      user = await Admin.findOne({ email });
      isAdmin = true;
    }

    if (!user) {
      return res.status(400).json({ detail: 'Invalid credentials' });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(400).json({ detail: 'Invalid credentials' });
    }

    // Check if admin is active
    if (isAdmin && !user.isActive) {
      return res.status(401).json({ detail: 'Account is deactivated' });
    }

    // Generate token
    const token = generateToken(user._id);

    res.json({
      access_token: token,
      token_type: 'bearer'
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ detail: 'Server error during login' });
  }
};

module.exports = {
  register,
  login
};