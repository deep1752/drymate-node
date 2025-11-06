const Slider = require('../models/Slider');
const { cloudinary } = require('../config/cloudinary');

// Get all sliders (public)
const getAllSliders = async (req, res) => {
  try {
    const { page = 1, limit = 10, status = 'active' } = req.query;
    
    const query = status ? { status } : {};

    const sliders = await Slider.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const formattedSliders = sliders.map(slider => ({
      id: slider._id,
      title: slider.title,
      subtitle: slider.subtitle,
      image: slider.image?.url || null,
      status: slider.status,
      created_at: slider.createdAt,
      updated_at: slider.updatedAt
    }));

    res.json(formattedSliders);
  } catch (error) {
    console.error('Get sliders error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

// Get slider by ID (public)
const getSliderById = async (req, res) => {
  try {
    const { slider_id } = req.params;

    const slider = await Slider.findById(slider_id);
    if (!slider) {
      return res.status(404).json({ detail: 'Slider not found' });
    }

    res.json({
      id: slider._id,
      title: slider.title,
      subtitle: slider.subtitle,
      image: slider.image?.url || null,
      status: slider.status,
      created_at: slider.createdAt,
      updated_at: slider.updatedAt
    });
  } catch (error) {
    console.error('Get slider error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

// Create slider (admin only)
const createSlider = async (req, res) => {
  try {
    const { title, subtitle, status = 'active' } = req.body;

    if (!req.file) {
      return res.status(400).json({ detail: 'Image is required' });
    }

    const sliderData = {
      title,
      subtitle,
      status,
      image: {
        url: req.file.path,
        publicId: req.file.filename
      }
    };

    const slider = new Slider(sliderData);
    await slider.save();

    res.status(201).json({
      id: slider._id,
      title: slider.title,
      subtitle: slider.subtitle,
      image: slider.image?.url || null,
      status: slider.status,
      created_at: slider.createdAt,
      updated_at: slider.updatedAt
    });
  } catch (error) {
    console.error('Create slider error:', error);
    
    // Delete uploaded image if slider creation fails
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

// Update slider (admin only)
const updateSlider = async (req, res) => {
  try {
    const { slider_id } = req.params;
    const { title, subtitle, status = 'active' } = req.body;

    const slider = await Slider.findById(slider_id);
    if (!slider) {
      return res.status(404).json({ detail: 'Slider not found' });
    }

    const updateData = {
      title,
      subtitle,
      status
    };

    // Handle image update
    if (req.file) {
      // Delete old image if exists
      if (slider.image && slider.image.publicId) {
        try {
          await cloudinary.uploader.destroy(slider.image.publicId);
        } catch (deleteError) {
          console.error('Error deleting old image:', deleteError);
        }
      }

      updateData.image = {
        url: req.file.path,
        publicId: req.file.filename
      };
    }

    const updatedSlider = await Slider.findByIdAndUpdate(
      slider_id,
      updateData,
      { new: true, runValidators: true }
    );

    res.json({
      id: updatedSlider._id,
      title: updatedSlider.title,
      subtitle: updatedSlider.subtitle,
      image: updatedSlider.image?.url || null,
      status: updatedSlider.status,
      created_at: updatedSlider.createdAt,
      updated_at: updatedSlider.updatedAt
    });
  } catch (error) {
    console.error('Update slider error:', error);
    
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

// Delete slider (admin only)
const deleteSlider = async (req, res) => {
  try {
    const { slider_id } = req.params;

    console.log('Attempting to delete slider with ID:', slider_id);

    // Validate ObjectId format
    if (!slider_id.match(/^[0-9a-fA-F]{24}$/)) {
      console.log('Invalid ObjectId format:', slider_id);
      return res.status(400).json({ detail: 'Invalid slider ID format' });
    }

    const slider = await Slider.findById(slider_id);
    if (!slider) {
      console.log('Slider not found in database:', slider_id);
      return res.status(404).json({ detail: 'Slider not found' });
    }

    console.log('Found slider to delete:', slider.title);

    // Delete image from Cloudinary if exists
    if (slider.image && slider.image.publicId) {
      try {
        await cloudinary.uploader.destroy(slider.image.publicId);
      } catch (deleteError) {
        console.error('Error deleting image:', deleteError);
      }
    }

    await Slider.findByIdAndDelete(slider_id);

    res.json({ detail: 'Deleted successfully' });
  } catch (error) {
    console.error('Delete slider error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

module.exports = {
  getAllSliders,
  getSliderById,
  createSlider,
  updateSlider,
  deleteSlider
};