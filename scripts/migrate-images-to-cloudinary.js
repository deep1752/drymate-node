const mongoose = require('mongoose');
const cloudinary = require('cloudinary').v2;
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Import models
const Product = require('../models/Product');
const Trainer = require('../models/Trainer');
const Slider = require('../models/Slider');

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Image mappings from MySQL data
const imageMapping = {
    products: {
        'uploads/products/booton_mushroom.jpg': 'Fresh Button Mushroom 200g',
        'uploads/products/white_oyster.jpg': 'Fresh Oyster Mushroom 200g',
        'uploads/products/king_oyster.jpg': 'Fresh King Oyster Mushroom 200g',
        'uploads/products/milky_mushroom.jpg': 'Fresh Milky Mushroom 200g',
        'uploads/products/cordycep_mushroom.jpg': 'Dried Cordycep Mushroom 10g ',
        'uploads/products/pink_oyster.jpg': 'Fresh Pink Oyster Mushroom 200g',
        'uploads/products/genodarma_mushroom.jpg': 'Dried Genoderma Mushroom 500g',
        'uploads/products/dry_oyster_mushroom.jpg': 'Dried Oyster Mushroom 500g',
        'uploads/products/oyster_mushroom_powder.jpg': 'Oyster Mushroom Powder 500g',
        'uploads/products/oyster_mushroom_capsule.jpg': 'Oyster Mushroom Capsule 60qnt',
        'uploads/products/cordycep_mushroom_culture_tubes.jpg': 'Cordycep Mushroom Culture Tubes ',
        'uploads/products/botton_mushroom_pickle.jpg': 'Button Mushroom Pickle 500g',
        'uploads/products/botton_oyster_spawn.jpg': 'Button Mushroom Spawn 1kg ',
        'uploads/products/plastic_bags.jpg': 'Button Mushroom Plastic Bags per packet ',
        'uploads/products/1d137b2d-eb42-4692-ac87-10ab66c523c8.jpg': 'Oyster Mushroom Plastic Bags per packet ',
        'uploads/products/formalin.jpg': 'Formaline Sterilize Liquid 1ltr',
        'uploads/products/botton_mushroom_compost_bags.jpg': 'Button Mushroom Compost Bags ',
        'uploads/products/oyster_mushroom_compost_bags.jpg': 'Oyster Mushroom Compost Bags '
    },
    trainers: {
        '1752511037.752287_someshsharma_team.jpg': 'Mr. Somesh Sharma ',
        '1752513951.645127_rajkumarsharma_team.jpg': 'Dr. Rajkumar Sharma',
        '1752511456.772381_deepakkumawat_team.jpg': 'Mr. Deepak Kumawat '
    },
    sliders: {
        'uploads/slider_images/slider.jpg': 'Grow Fresh, Eat Pure',
        'uploads/slider_images/slider1.jpg': 'From Spore to Success',
        'uploads/slider_images/wp12604968-mushroom-autumn-wallpapers.jpg': 'Harvest Health Naturally'
    }
};

async function connectToMongoDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('✅ Connected to MongoDB');
    } catch (error) {
        console.error('❌ MongoDB connection error:', error);
        process.exit(1);
    }
}

async function uploadImageToCloudinary(imagePath, folder, publicId) {
    try {
        // Check if local file exists
        const fullPath = path.join(process.cwd(), 'backend', imagePath);

        if (!fs.existsSync(fullPath)) {
            console.log(`⚠️  Local file not found: ${fullPath}`);
            return null;
        }

        console.log(`📤 Uploading ${imagePath} to Cloudinary...`);

        const result = await cloudinary.uploader.upload(fullPath, {
            folder: `drymate/${folder}`,
            public_id: publicId,
            overwrite: true,
            transformation: [
                { width: 1000, height: 1000, crop: 'limit' },
                { quality: 'auto' }
            ]
        });

        console.log(`✅ Uploaded: ${result.secure_url}`);
        return {
            url: result.secure_url,
            publicId: result.public_id
        };
    } catch (error) {
        console.error(`❌ Error uploading ${imagePath}:`, error.message);
        return null;
    }
}

async function migrateProductImages() {
    try {
        console.log('🍄 Migrating product images...');

        let successCount = 0;
        let failCount = 0;

        for (const [imagePath, productName] of Object.entries(imageMapping.products)) {
            try {
                const product = await Product.findOne({ name: productName });

                if (!product) {
                    console.log(`⚠️  Product not found: ${productName}`);
                    failCount++;
                    continue;
                }

                const fileName = path.basename(imagePath, path.extname(imagePath));
                const publicId = `product_${fileName}_${Date.now()}`;

                const imageData = await uploadImageToCloudinary(imagePath, 'products', publicId);

                if (imageData) {
                    product.image = imageData;
                    await product.save();
                    successCount++;
                    console.log(`✅ Updated product: ${productName}`);
                } else {
                    failCount++;
                }
            } catch (error) {
                console.error(`❌ Error processing product ${productName}:`, error.message);
                failCount++;
            }
        }

        console.log(`📊 Product images: ${successCount} success, ${failCount} failed`);
    } catch (error) {
        console.error('❌ Error migrating product images:', error);
    }
}

async function migrateTrainerImages() {
    try {
        console.log('👨‍🏫 Migrating trainer images...');

        let successCount = 0;
        let failCount = 0;

        for (const [imagePath, trainerName] of Object.entries(imageMapping.trainers)) {
            try {
                const trainer = await Trainer.findOne({ name: trainerName });

                if (!trainer) {
                    console.log(`⚠️  Trainer not found: ${trainerName}`);
                    failCount++;
                    continue;
                }

                const fileName = path.basename(imagePath, path.extname(imagePath));
                const publicId = `trainer_${fileName}`;

                // For trainers, the image path doesn't include 'uploads/trainers/'
                const fullImagePath = `uploads/trainers/${imagePath}`;

                const imageData = await uploadImageToCloudinary(fullImagePath, 'trainers', publicId);

                if (imageData) {
                    trainer.image = imageData;
                    await trainer.save();
                    successCount++;
                    console.log(`✅ Updated trainer: ${trainerName}`);
                } else {
                    failCount++;
                }
            } catch (error) {
                console.error(`❌ Error processing trainer ${trainerName}:`, error.message);
                failCount++;
            }
        }

        console.log(`📊 Trainer images: ${successCount} success, ${failCount} failed`);
    } catch (error) {
        console.error('❌ Error migrating trainer images:', error);
    }
}

async function migrateSliderImages() {
    try {
        console.log('🖼️ Migrating slider images...');

        let successCount = 0;
        let failCount = 0;

        for (const [imagePath, sliderTitle] of Object.entries(imageMapping.sliders)) {
            try {
                const slider = await Slider.findOne({ title: sliderTitle });

                if (!slider) {
                    console.log(`⚠️  Slider not found: ${sliderTitle}`);
                    failCount++;
                    continue;
                }

                const fileName = path.basename(imagePath, path.extname(imagePath));
                const publicId = `slider_${fileName}_${Date.now()}`;

                const imageData = await uploadImageToCloudinary(imagePath, 'sliders', publicId);

                if (imageData) {
                    slider.image = imageData;
                    await slider.save();
                    successCount++;
                    console.log(`✅ Updated slider: ${sliderTitle}`);
                } else {
                    failCount++;
                }
            } catch (error) {
                console.error(`❌ Error processing slider ${sliderTitle}:`, error.message);
                failCount++;
            }
        }

        console.log(`📊 Slider images: ${successCount} success, ${failCount} failed`);
    } catch (error) {
        console.error('❌ Error migrating slider images:', error);
    }
}

async function createPlaceholderImages() {
    try {
        console.log('🖼️ Creating placeholder images for missing files...');

        // Create placeholder for products without images
        const productsWithoutImages = await Product.find({
            $or: [
                { 'image.url': null },
                { 'image.url': { $exists: false } }
            ]
        });

        for (const product of productsWithoutImages) {
            try {
                // Use a default mushroom image from Unsplash
                const placeholderUrl = 'https://images.unsplash.com/photo-1518864677427-aca22c9f8f7e?w=500&h=500&fit=crop';

                product.image = {
                    url: placeholderUrl,
                    publicId: `placeholder_product_${product._id}`
                };

                await product.save();
                console.log(`✅ Added placeholder for product: ${product.name}`);
            } catch (error) {
                console.error(`❌ Error adding placeholder for product ${product.name}:`, error.message);
            }
        }

        // Create placeholder for trainers without images
        const trainersWithoutImages = await Trainer.find({
            $or: [
                { 'image.url': null },
                { 'image.url': { $exists: false } }
            ]
        });

        for (const trainer of trainersWithoutImages) {
            try {
                // Use a default person image from Unsplash
                const placeholderUrl = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop';

                trainer.image = {
                    url: placeholderUrl,
                    publicId: `placeholder_trainer_${trainer._id}`
                };

                await trainer.save();
                console.log(`✅ Added placeholder for trainer: ${trainer.name}`);
            } catch (error) {
                console.error(`❌ Error adding placeholder for trainer ${trainer.name}:`, error.message);
            }
        }

        // Create placeholder for sliders without images
        const slidersWithoutImages = await Slider.find({
            $or: [
                { 'image.url': null },
                { 'image.url': { $exists: false } }
            ]
        });

        for (const slider of slidersWithoutImages) {
            try {
                // Use a default farm image from Unsplash
                const placeholderUrl = 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&h=600&fit=crop';

                slider.image = {
                    url: placeholderUrl,
                    publicId: `placeholder_slider_${slider._id}`
                };

                await slider.save();
                console.log(`✅ Added placeholder for slider: ${slider.title}`);
            } catch (error) {
                console.error(`❌ Error adding placeholder for slider ${slider.title}:`, error.message);
            }
        }

    } catch (error) {
        console.error('❌ Error creating placeholder images:', error);
    }
}

async function runImageMigration() {
    try {
        console.log('🚀 Starting image migration to Cloudinary...\n');

        await connectToMongoDB();

        console.log('📋 Migration will look for images in the following directories:');
        console.log('   - backend/uploads/products/');
        console.log('   - backend/uploads/trainers/');
        console.log('   - backend/uploads/slider_images/');
        console.log('');

        const readline = require('readline');
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        const proceed = await new Promise((resolve) => {
            rl.question('Do you want to proceed with image migration? (y/N): ', (answer) => {
                resolve(answer.toLowerCase() === 'y' || answer.toLowerCase() === 'yes');
            });
        });

        rl.close();

        if (!proceed) {
            console.log('❌ Migration cancelled');
            return;
        }

        // Run image migrations
        await migrateProductImages();
        await migrateTrainerImages();
        await migrateSliderImages();

        // Create placeholders for missing images
        await createPlaceholderImages();

        console.log('\n🎉 Image migration completed!');
        console.log('\n📋 Next Steps:');
        console.log('   1. Check your Cloudinary dashboard to verify uploads');
        console.log('   2. Test the API endpoints to ensure images are loading');
        console.log('   3. Replace placeholder images with actual images if needed');
        console.log('   4. Update any hardcoded image paths in your frontend');

    } catch (error) {
        console.error('❌ Image migration failed:', error);
    } finally {
        await mongoose.connection.close();
        console.log('🔌 MongoDB connection closed');
        process.exit(0);
    }
}

// Run migration if this file is executed directly
if (require.main === module) {
    runImageMigration();
}

module.exports = { runImageMigration };