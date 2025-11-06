const Trainer = require('../models/Trainer');
const { cloudinary } = require('../config/cloudinary');

// Get all trainers (public)
const getAllTrainers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    
    const query = search ? {
      $or: [
        { name: { $regex: search, $options: 'i' } },
        { designation: { $regex: search, $options: 'i' } }
      ]
    } : {};

    const trainers = await Trainer.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const formattedTrainers = trainers.map(trainer => ({
      id: trainer._id,
      name: trainer.name,
      designation: trainer.designation,
      mobile_number: trainer.mobileNumber,
      twitter_link: trainer.twitterLink,
      fb_link: trainer.fbLink,
      linkedin_link: trainer.linkedinLink,
      image: trainer.image?.url || null,
      created_at: trainer.createdAt,
      updated_at: trainer.updatedAt
    }));

    res.json(formattedTrainers);
  } catch (error) {
    console.error('Get trainers error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

// Get trainer by ID (public)
const getTrainerById = async (req, res) => {
  try {
    const { trainer_id } = req.params;

    const trainer = await Trainer.findById(trainer_id);
    if (!trainer) {
      return res.status(404).json({ detail: 'Trainer not found' });
    }

    res.json({
      id: trainer._id,
      name: trainer.name,
      designation: trainer.designation,
      mobile_number: trainer.mobileNumber,
      twitter_link: trainer.twitterLink,
      fb_link: trainer.fbLink,
      linkedin_link: trainer.linkedinLink,
      image: trainer.image?.url || null,
      created_at: trainer.createdAt,
      updated_at: trainer.updatedAt
    });
  } catch (error) {
    console.error('Get trainer error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

// Create trainer (admin only)
const createTrainer = async (req, res) => {
  try {
    const { 
      name, 
      designation, 
      mobile_number, 
      twitter_link = '', 
      fb_link = '', 
      linkedin_link = '' 
    } = req.body;

    if (!req.file) {
      return res.status(400).json({ detail: 'Image is required' });
    }

    const trainerData = {
      name,
      designation,
      mobileNumber: mobile_number,
      twitterLink: twitter_link,
      fbLink: fb_link,
      linkedinLink: linkedin_link,
      image: {
        url: req.file.path,
        publicId: req.file.filename
      }
    };

    const trainer = new Trainer(trainerData);
    await trainer.save();

    res.status(201).json({
      id: trainer._id,
      name: trainer.name,
      designation: trainer.designation,
      mobile_number: trainer.mobileNumber,
      twitter_link: trainer.twitterLink,
      fb_link: trainer.fbLink,
      linkedin_link: trainer.linkedinLink,
      image: trainer.image?.url || null,
      created_at: trainer.createdAt,
      updated_at: trainer.updatedAt
    });
  } catch (error) {
    console.error('Create trainer error:', error);
    
    // Delete uploaded image if trainer creation fails
    if (req.file) {
      try {
        await cloudinary.uploader.destroy(req.file.filename);
      } catch (deleteError) {
        console.error('Error deleting image:', deleteError);
      }
    }
    
    res.status(500).json({ detail: 'Server error' });
  }
};

// Update trainer (admin only)
const updateTrainer = async (req, res) => {
  try {
    const { trainer_id } = req.params;
    const { 
      name, 
      designation, 
      mobile_number, 
      twitter_link = '', 
      fb_link = '', 
      linkedin_link = '' 
    } = req.body;

    const trainer = await Trainer.findById(trainer_id);
    if (!trainer) {
      return res.status(404).json({ detail: 'Trainer not found' });
    }

    const updateData = {
      name,
      designation,
      mobileNumber: mobile_number,
      twitterLink: twitter_link,
      fbLink: fb_link,
      linkedinLink: linkedin_link
    };

    // Handle image update
    if (req.file) {
      // Delete old image if exists
      if (trainer.image && trainer.image.publicId) {
        try {
          await cloudinary.uploader.destroy(trainer.image.publicId);
        } catch (deleteError) {
          console.error('Error deleting old image:', deleteError);
        }
      }

      updateData.image = {
        url: req.file.path,
        publicId: req.file.filename
      };
    }

    const updatedTrainer = await Trainer.findByIdAndUpdate(
      trainer_id,
      updateData,
      { new: true, runValidators: true }
    );

    res.json({
      id: updatedTrainer._id,
      name: updatedTrainer.name,
      designation: updatedTrainer.designation,
      mobile_number: updatedTrainer.mobileNumber,
      twitter_link: updatedTrainer.twitterLink,
      fb_link: updatedTrainer.fbLink,
      linkedin_link: updatedTrainer.linkedinLink,
      image: updatedTrainer.image?.url || null,
      created_at: updatedTrainer.createdAt,
      updated_at: updatedTrainer.updatedAt
    });
  } catch (error) {
    console.error('Update trainer error:', error);
    
    // Delete uploaded image if update fails
    if (req.file) {
      try {
        await cloudinary.uploader.destroy(req.file.filename);
      } catch (deleteError) {
        console.error('Error deleting image:', deleteError);
      }
    }
    
    res.status(500).json({ detail: 'Server error' });
  }
};

// Delete trainer (admin only)
const deleteTrainer = async (req, res) => {
  try {
    const { trainer_id } = req.params;

    const trainer = await Trainer.findById(trainer_id);
    if (!trainer) {
      return res.status(404).json({ detail: 'Trainer not found' });
    }

    // Delete image from Cloudinary if exists
    if (trainer.image && trainer.image.publicId) {
      try {
        await cloudinary.uploader.destroy(trainer.image.publicId);
      } catch (deleteError) {
        console.error('Error deleting image:', deleteError);
      }
    }

    await Trainer.findByIdAndDelete(trainer_id);

    res.json({ message: 'Trainer deleted successfully' });
  } catch (error) {
    console.error('Delete trainer error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

module.exports = {
  getAllTrainers,
  getTrainerById,
  createTrainer,
  updateTrainer,
  deleteTrainer
};