const mongoose = require('mongoose');

const sliderSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    maxlength: [255, 'Title cannot exceed 255 characters']
  },
  subtitle: {
    type: String,
    required: [true, 'Subtitle is required'],
    maxlength: [255, 'Subtitle cannot exceed 255 characters']
  },
  image: {
    url: {
      type: String,
      required: [true, 'Image is required']
    },
    publicId: {
      type: String,
      required: [true, 'Image public ID is required']
    }
  },
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Slider', sliderSchema);