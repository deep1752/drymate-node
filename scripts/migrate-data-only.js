const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('../models/User');
const Product = require('../models/Product');
const Trainer = require('../models/Trainer');
const Slider = require('../models/Slider');
const Contact = require('../models/Contact');
const Admin = require('../models/Admin');

// MySQL data extracted from your SQL dump
const mysqlData = {
  users: [
    {
      first_name: 'Deepak',
      last_name: 'Kumawat',
      email: 'deepakkumawat1751@gmail.com',
      password: '$2b$12$aXjJPH6rMvVbEvclyhqCoOfd8Gee0gH8ZTgwDawWQ8eRk/3yCT0lW',
      mobile: '7727880048',
      age: 25,
      gender: 'male',
      role: 'admin',
      created_at: '2025-05-16 01:01:18'
    },
    {
      first_name: 'deepak',
      last_name: 'kumawat',
      email: 'deepakkumawat1752@gmail.com',
      password: '$2b$12$jdrJO/81Gi4LILnh9uqXIe7TSEjyIhkcPybDt/35vEmz2W.GuziYG',
      mobile: '7727880068',
      age: 24,
      gender: 'Male',
      role: 'customer',
      created_at: '2025-05-16 11:00:25'
    },
    {
      first_name: 'deepak',
      last_name: 'kumawat',
      email: 'deepakkumawat175@gmail.com',
      password: '$2b$12$WZVgPW0EsKe31WTXL32jdOoP4tCLmWw0BIMYfxk8G1UVDx/c54UFm',
      mobile: '8727880048',
      age: 23,
      gender: 'Male',
      role: 'customer',
      created_at: '2025-06-01 04:44:23'
    }
  ],

  products: [
    { name: 'Fresh Button Mushroom 200g', price: 129, discount: 50, final_price: 79, discripction: '100% pure botton mushroom|Fresh & Organic| ', status: 'active', created: '2025-06-12 15:20:37' },
    { name: 'Fresh Oyster Mushroom 200g', price: 129, discount: 50, final_price: 79, discripction: '100% pure oyster mushroom | Fresh & Organic|', status: 'active', created: '2025-06-29 08:19:05' },
    { name: 'Fresh King Oyster Mushroom 200g', price: 129, discount: 50, final_price: 79, discripction: '100% pure king oyster mushroom| Fresh & Organic|', status: 'active', created: '2025-06-29 08:20:59' },
    { name: 'Fresh Milky Mushroom 200g', price: 129, discount: 50, final_price: 79, discripction: '100% pure milky mushroom | Fresh & Organic|', status: 'active', created: '2025-06-29 08:27:27' },
    { name: 'Dried Cordycep Mushroom 10g ', price: 2299, discount: 300, final_price: 1999, discripction: 'cordycep militaries mushroom also called as stamina power house ', status: 'active', created: '2025-06-29 08:49:49' },
    { name: 'Fresh Pink Oyster Mushroom 200g', price: 129, discount: 50, final_price: 79, discripction: '100% pure pink oyster mushroom| Fresh & Organic|', status: 'active', created: '2025-06-29 09:05:02' },
    { name: 'Dried Genoderma Mushroom 500g', price: 3999, discount: 300, final_price: 3699, discripction: '100% pure dried Genoderma lucidam mushroom| Medicinal Value High |', status: 'active', created: '2025-06-30 11:57:29' },
    { name: 'Dried Oyster Mushroom 500g', price: 1199, discount: 300, final_price: 899, discripction: '100% pure dried white oyster mushroom | Medicinal Value High|', status: 'active', created: '2025-06-30 12:01:16' },
    { name: 'Oyster Mushroom Powder 500g', price: 1499, discount: 300, final_price: 1199, discripction: '100% pure white oyster mushroom powder | Source of Vitamin D |', status: 'active', created: '2025-06-30 12:03:10' },
    { name: 'Oyster Mushroom Capsule 60qnt', price: 599, discount: 250, final_price: 349, discripction: '100% pure white oyster mushroom powder capsules| Source of Vitamin D|', status: 'active', created: '2025-06-30 12:05:56' },
    { name: 'Cordycep Mushroom Culture Tubes ', price: 2299, discount: 400, final_price: 1899, discripction: '100% pure and fresh cordycep mushroom culture tube | per tube |', status: 'active', created: '2025-06-30 12:09:20' },
    { name: 'Button Mushroom Pickle 500g', price: 299, discount: 50, final_price: 249, discripction: '100% pure and fresh botton mushroom pickle| Fresh & Organic|', status: 'active', created: '2025-06-30 12:12:10' },
    { name: 'Button Mushroom Spawn 1kg ', price: 199, discount: 80, final_price: 119, discripction: '100% pure and fresh botton mushroom Spawn| Grow Botton Mushroom 😊|', status: 'active', created: '2025-06-30 12:14:03' },
    { name: 'Oyster Mushroom Spawn 1kg ', price: 199, discount: 80, final_price: 119, discripction: '100% pure and fresh Oyster mushroom Spawn| Grow Oyster all Varieties|', status: 'active', created: '2025-06-30 12:16:36' },
    { name: 'Milky Mushroom Spawn 1kg ', price: 199, discount: 80, final_price: 119, discripction: '100% pure and fresh Milky Mushroom Spawn| Grow your Milky 🤭|', status: 'active', created: '2025-06-30 12:21:33' },
    { name: 'Button Mushroom Plastic Bags per packet ', price: 199, discount: 20, final_price: 179, discripction: 'Botton Mushroom Plastic Bags per packet 60 plastic bags', status: 'active', created: '2025-06-30 12:25:18' },
    { name: 'Oyster Mushroom Plastic Bags per packet ', price: 199, discount: 20, final_price: 179, discripction: 'Oyster Mushroom Plastic Bags per packet 60 plastic bags ', status: 'active', created: '2025-06-30 12:26:48' },
    { name: 'Formaline Sterilize Liquid 1ltr', price: 199, discount: 50, final_price: 149, discripction: '100% pure and original formaline Sterilize Liquid ', status: 'active', created: '2025-06-30 12:29:31' },
    { name: 'Button Mushroom Compost Bags ', price: 179, discount: 50, final_price: 129, discripction: '100% fresh Botton Mushroom compost bags | per bag |', status: 'active', created: '2025-06-30 12:36:05' },
    { name: 'Oyster Mushroom Compost Bags ', price: 119, discount: 50, final_price: 69, discripction: '100% pure and fresh Oyster mushroom Compost Bags| per bag |', status: 'active', created: '2025-06-30 12:38:13' }
  ],

  trainers: [
    { name: 'Mr. Somesh Sharma ', designation: 'Co-Founder', mobile_number: '8504893778', twitter_link: 'https://www.instagram.com/', fb_link: 'https://www.instagram.com/', linkedin_link: 'https://www.linkedin.com/in/somesh-sharma-ab2969247?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', created_at: '2025-05-16 02:52:37' },
    { name: 'Dr. Rajkumar Sharma', designation: 'Co-Founder', mobile_number: '8504893778', twitter_link: 'https://www.instagram.com/', fb_link: 'https://www.instagram.com/', linkedin_link: 'https://www.linkedin.com/in/somesh-sharma-ab2969247?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', created_at: '2025-05-16 02:52:37' },
    { name: 'Mr. Deepak Kumawat ', designation: 'Managing & Support ', mobile_number: '7727880048', twitter_link: 'https://www.instagram.com/', fb_link: 'https://www.instagram.com/', linkedin_link: '', created_at: '2025-05-16 02:52:37' }
  ],

  sliders: [
    { title: 'Grow Fresh, Eat Pure', subtitle: 'Organic mushroom farming made simple and sustainable.', status: 'active', created_at: '2025-05-15 21:13:15' },
    { title: 'From Spore to Success', subtitle: 'Master the art of mushroom cultivation with our expert training and resources.', status: 'active', created_at: '2025-05-15 21:13:15' },
    { title: 'Harvest Health Naturally', subtitle: 'Supplying fresh, chemical-free mushrooms straight from our farm to your plate.', status: 'active', created_at: '2025-05-15 21:13:15' }
  ],

  contacts: [
    { name: 'deepak kumawat', email: 'deepakkumawat1752@gmail.com', subject: 'test', message: 'gffgff' },
    { name: 'deepak kumawat', email: 'deepakkumawat1752@gmail.com', subject: 'sasasas', message: 'ssssssssssssssssssssss' },
    { name: 'Deepak', email: 'deepakkumawat1752@gmail.com', subject: 'Tttt', message: 'Hiii' },
    { name: 'Premprakash kumawat', email: 'kumawatpremprakash4@gmail.com', subject: 'Checking website ', message: 'Checking website ' },
    { name: 'Bhupendra Kashyap ', email: 'bhupendrakashyap53@gmail.com', subject: 'Mushroom Farm ', message: 'Mushroom Farm ' },
    { name: 'Bhargish Vaghasia', email: 'bhargishvaghasia2026@gmail.com', subject: 'Training ', message: 'Join training ' }
  ]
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

async function clearExistingData() {
  try {
    console.log('🧹 Clearing existing data...');
    await User.deleteMany({});
    await Product.deleteMany({});
    await Trainer.deleteMany({});
    await Slider.deleteMany({});
    await Contact.deleteMany({});
    await Admin.deleteMany({});
    console.log('✅ Existing data cleared');
  } catch (error) {
    console.error('❌ Error clearing data:', error);
    throw error;
  }
}

async function migrateData() {
  try {
    console.log('🚀 Starting data migration...\n');
    
    await connectToMongoDB();
    await clearExistingData();
    
    // Migrate Users
    console.log('👥 Migrating users...');
    for (const userData of mysqlData.users) {
      const user = new User({
        firstName: userData.first_name,
        lastName: userData.last_name,
        email: userData.email,
        password: userData.password,
        mobile: userData.mobile,
        age: userData.age,
        gender: userData.gender?.toLowerCase(),
        role: userData.role,
        createdAt: new Date(userData.created_at)
      });
      user.isModified = () => false; // Skip password hashing
      await user.save();
    }
    console.log(`✅ Migrated ${mysqlData.users.length} users`);
    
    // Migrate Products
    console.log('🍄 Migrating products...');
    for (const productData of mysqlData.products) {
      // Calculate discount percentage from absolute discount amount
      const discountPercentage = productData.discount > 100 
        ? Math.round((productData.discount / productData.price) * 100)
        : productData.discount;
      
      // Ensure discount doesn't exceed 100%
      const validDiscount = Math.min(discountPercentage, 99);
      
      const product = new Product({
        name: productData.name,
        price: productData.price,
        discount: validDiscount,
        finalPrice: productData.final_price,
        description: productData.discripction,
        status: productData.status,
        image: {
          url: 'https://images.unsplash.com/photo-1518864677427-aca22c9f8f7e?w=500&h=500&fit=crop',
          publicId: `placeholder_product_${Date.now()}`
        },
        createdAt: new Date(productData.created)
      });
      await product.save();
    }
    console.log(`✅ Migrated ${mysqlData.products.length} products`);
    
    // Migrate Trainers
    console.log('👨‍🏫 Migrating trainers...');
    for (const trainerData of mysqlData.trainers) {
      const trainer = new Trainer({
        name: trainerData.name,
        designation: trainerData.designation,
        mobileNumber: trainerData.mobile_number,
        twitterLink: trainerData.twitter_link || '',
        fbLink: trainerData.fb_link || '',
        linkedinLink: trainerData.linkedin_link || '',
        image: {
          url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop',
          publicId: `placeholder_trainer_${Date.now()}`
        },
        createdAt: new Date(trainerData.created_at)
      });
      await trainer.save();
    }
    console.log(`✅ Migrated ${mysqlData.trainers.length} trainers`);
    
    // Migrate Sliders
    console.log('🖼️ Migrating sliders...');
    for (const sliderData of mysqlData.sliders) {
      const slider = new Slider({
        title: sliderData.title,
        subtitle: sliderData.subtitle,
        image: {
          url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&h=600&fit=crop',
          publicId: `placeholder_slider_${Date.now()}`
        },
        status: sliderData.status,
        createdAt: new Date(sliderData.created_at)
      });
      await slider.save();
    }
    console.log(`✅ Migrated ${mysqlData.sliders.length} sliders`);
    
    // Migrate Contacts
    console.log('📧 Migrating contacts...');
    for (const contactData of mysqlData.contacts) {
      const contact = new Contact({
        name: contactData.name,
        email: contactData.email,
        subject: contactData.subject,
        message: contactData.message,
        status: 'pending'
      });
      await contact.save();
    }
    console.log(`✅ Migrated ${mysqlData.contacts.length} contacts`);
    
    // Create Admin
    console.log('👑 Creating admin...');
    const defaultPassword = 'admin123456';
    const hashedPassword = await bcrypt.hash(defaultPassword, 12);
    
    const admin = new Admin({
      name: 'DryMate Mushrooms',
      email: 'DryMate@example.com',
      password: hashedPassword,
      role: 'admin',
      permissions: ['read', 'write', 'delete', 'manage_users', 'manage_products', 'manage_trainers'],
      isActive: true,
      mobile: '+919636642396',
      address: '',
      twitterLink: 'https://x.com/account/access',
      linkedinLink: 'https://www.linkedin.com/in/somesh-sharma-ab2969247?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
      fbLink: 'https://facebook.com/yourusername',
      instaLink: 'https://www.instagram.com/drymatemushroom?igsh=YzVsbGh3cjJqaTh3',
      youtubeLink: 'https://www.youtube.com/',
      experienceInYear: 5,
      completeProjectNumbers: 20,
      happyClientNumbers: 50
    });
    await admin.save();
    console.log('✅ Created admin account');
    
    console.log('\n🎉 Data migration completed successfully!');
    console.log('\n📋 Migration Summary:');
    console.log(`   Users: ${mysqlData.users.length}`);
    console.log(`   Products: ${mysqlData.products.length}`);
    console.log(`   Trainers: ${mysqlData.trainers.length}`);
    console.log(`   Sliders: ${mysqlData.sliders.length}`);
    console.log(`   Contacts: ${mysqlData.contacts.length}`);
    console.log(`   Admins: 1`);
    
    console.log('\n⚠️  Important Notes:');
    console.log('   1. Admin login: admin@drymate.com / admin123456');
    console.log('   2. User passwords are preserved from MySQL');
    console.log('   3. Placeholder images are used - upload real images via API');
    
  } catch (error) {
    console.error('❌ Migration failed:', error);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 MongoDB connection closed');
    process.exit(0);
  }
}

// Run migration
migrateData();