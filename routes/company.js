const express = require('express');
const Admin = require('../models/Admin');
const { authenticateToken, adminOnly } = require('../middleware/auth');

const router = express.Router();

// Get public company information (no authentication required)
router.get('/info', async (req, res) => {
  try {
    // Get the first admin record which contains company info
    const admin = await Admin.findOne().select('-password -permissions -isActive');
    
    if (!admin) {
      return res.status(404).json({ message: 'Company information not found' });
    }

    // Return public company information
    res.json({
      id: admin._id,
      brand_name: admin.name,
      email: admin.email,
      mobile_number: admin.mobile || '',
      address: admin.address || '',
      twitter_link: admin.twitterLink || '',
      linkedin_link: admin.linkedinLink || '',
      fb_link: admin.fbLink || '',
      insta_link: admin.instaLink || '',
      youtube_link: admin.youtubeLink || '',
      experience_in_year: admin.experienceInYear || 0,
      complete_project_numbers: admin.completeProjectNumbers || 0,
      happy_client_numbers: admin.happyClientNumbers || 0,
      created_at: admin.createdAt,
      updated_at: admin.updatedAt
    });
  } catch (error) {
    console.error('Get company info error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update company information (admin only)
router.put('/update', authenticateToken, adminOnly, async (req, res) => {
  try {
    const {
      brand_name,
      email,
      mobile_number,
      address,
      twitter_link,
      linkedin_link,
      fb_link,
      insta_link,
      youtube_link,
      experience_in_year,
      complete_project_numbers,
      happy_client_numbers
    } = req.body;

    // Get the first admin record (company info)
    const admin = await Admin.findOne();
    
    if (!admin) {
      return res.status(404).json({ message: 'Company information not found' });
    }

    // Update the admin record with new company info
    const updateData = {};
    if (brand_name !== undefined) updateData.name = brand_name;
    if (email !== undefined) updateData.email = email;
    if (mobile_number !== undefined) updateData.mobile = mobile_number;
    if (address !== undefined) updateData.address = address;
    if (twitter_link !== undefined) updateData.twitterLink = twitter_link;
    if (linkedin_link !== undefined) updateData.linkedinLink = linkedin_link;
    if (fb_link !== undefined) updateData.fbLink = fb_link;
    if (insta_link !== undefined) updateData.instaLink = insta_link;
    if (youtube_link !== undefined) updateData.youtubeLink = youtube_link;
    if (experience_in_year !== undefined) updateData.experienceInYear = experience_in_year;
    if (complete_project_numbers !== undefined) updateData.completeProjectNumbers = complete_project_numbers;
    if (happy_client_numbers !== undefined) updateData.happyClientNumbers = happy_client_numbers;

    const updatedAdmin = await Admin.findByIdAndUpdate(
      admin._id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password -permissions');

    res.json({
      message: 'Company information updated successfully',
      company: {
        id: updatedAdmin._id,
        brand_name: updatedAdmin.name,
        email: updatedAdmin.email,
        mobile_number: updatedAdmin.mobile || '',
        address: updatedAdmin.address || '',
        twitter_link: updatedAdmin.twitterLink || '',
        linkedin_link: updatedAdmin.linkedinLink || '',
        fb_link: updatedAdmin.fbLink || '',
        insta_link: updatedAdmin.instaLink || '',
        youtube_link: updatedAdmin.youtubeLink || '',
        experience_in_year: updatedAdmin.experienceInYear || 0,
        complete_project_numbers: updatedAdmin.completeProjectNumbers || 0,
        happy_client_numbers: updatedAdmin.happyClientNumbers || 0,
        updated_at: updatedAdmin.updatedAt
      }
    });
  } catch (error) {
    console.error('Update company info error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;