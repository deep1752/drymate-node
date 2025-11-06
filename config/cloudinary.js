const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Create storage for different image types
const createCloudinaryStorage = (folder) => {
  return new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
      folder: `drymate/${folder}`,
      allowed_formats: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
      transformation: [
        { width: 1000, height: 1000, crop: 'limit' },
        { quality: 'auto' }
      ]
    },
  });
};

// Create multer instances for different image types
const productUpload = multer({ 
  storage: createCloudinaryStorage('products'),
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

const trainerUpload = multer({ 
  storage: createCloudinaryStorage('trainers'),
  limits: { fileSize: 5 * 1024 * 1024 }
});

const sliderUpload = multer({ 
  storage: createCloudinaryStorage('sliders'),
  limits: { fileSize: 5 * 1024 * 1024 }
});

module.exports = {
  cloudinary,
  productUpload,
  trainerUpload,
  sliderUpload
};