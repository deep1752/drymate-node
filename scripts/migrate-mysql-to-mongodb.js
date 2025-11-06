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
      id: 1,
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
      id: 2,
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
      id: 3,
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
    {
      id: 12,
      name: 'Fresh Button Mushroom 200g',
      price: 129,
      discount: 50,
      final_price: 79,
      discripction: '100% pure botton mushroom|Fresh & Organic| ',
      status: 'active',
      image: 'uploads/products/booton_mushroom.jpg',
      created: '2025-06-12 15:20:37'
    },
    {
      id: 17,
      name: 'Fresh Oyster Mushroom 200g',
      price: 129,
      discount: 50,
      final_price: 79,
      discripction: '100% pure oyster mushroom | Fresh & Organic|',
      status: 'active',
      image: 'uploads/products/white_oyster.jpg',
      created: '2025-06-29 08:19:05'
    },
    {
      id: 18,
      name: 'Fresh King Oyster Mushroom 200g',
      price: 129,
      discount: 50,
      final_price: 79,
      discripction: '100% pure king oyster mushroom| Fresh & Organic|',
      status: 'active',
      image: 'uploads/products/king_oyster.jpg',
      created: '2025-06-29 08:20:59'
    },
    {
      id: 19,
      name: 'Fresh Milky Mushroom 200g',
      price: 129,
      discount: 50,
      final_price: 79,
      discripction: '100% pure milky mushroom | Fresh & Organic|',
      status: 'active',
      image: 'uploads/products/milky_mushroom.jpg',
      created: '2025-06-29 08:27:27'
    },
    {
      id: 20,
      name: 'Dried Cordycep Mushroom 10g ',
      price: 2299,
      discount: 300,
      final_price: 1999,
      discripction: 'cordycep militaries mushroom also called as stamina power house ',
      status: 'active',
      image: 'uploads/products/cordycep_mushroom.jpg',
      created: '2025-06-29 08:49:49'
    },
    {
      id: 22,
      name: 'Fresh Pink Oyster Mushroom 200g',
      price: 129,
      discount: 50,
      final_price: 79,
      discripction: '100% pure pink oyster mushroom| Fresh & Organic|',
      status: 'active',
      image: 'uploads/products/pink_oyster.jpg',
      created: '2025-06-29 09:05:02'
    },
    {
      id: 23,
      name: 'Dried Genoderma Mushroom 500g',
      price: 3999,
      discount: 300,
      final_price: 3699,
      discripction: '100% pure dried Genoderma lucidam mushroom| Medicinal Value High |',
      status: 'active',
      image: 'uploads/products/genodarma_mushroom.jpg',
      created: '2025-06-30 11:57:29'
    },
    {
      id: 24,
      name: 'Dried Oyster Mushroom 500g',
      price: 1199,
      discount: 300,
      final_price: 899,
      discripction: '100% pure dried white oyster mushroom | Medicinal Value High|',
      status: 'active',
      image: 'uploads/products/dry_oyster_mushroom.jpg',
      created: '2025-06-30 12:01:16'
    },
    {
      id: 25,
      name: 'Oyster Mushroom Powder 500g',
      price: 1499,
      discount: 300,
      final_price: 1199,
      discripction: '100% pure white oyster mushroom powder | Source of Vitamin D |',
      status: 'active',
      image: 'uploads/products/oyster_mushroom_powder.jpg',
      created: '2025-06-30 12:03:10'
    },
    {
      id: 26,
      name: 'Oyster Mushroom Capsule 60qnt',
      price: 599,
      discount: 250,
      final_price: 349,
      discripction: '100% pure white oyster mushroom powder capsules| Source of Vitamin D|',
      status: 'active',
      image: 'uploads/products/oyster_mushroom_capsule.jpg',
      created: '2025-06-30 12:05:56'
    },
    {
      id: 27,
      name: 'Cordycep Mushroom Culture Tubes ',
      price: 2299,
      discount: 400,
      final_price: 1899,
      discripction: '100% pure and fresh cordycep mushroom culture tube | per tube |',
      status: 'active',
      image: 'uploads/products/cordycep_mushroom_culture_tubes.jpg',
      created: '2025-06-30 12:09:20'
    },
    {
      id: 28,
      name: 'Button Mushroom Pickle 500g',
      price: 299,
      discount: 50,
      final_price: 249,
      discripction: '100% pure and fresh botton mushroom pickle| Fresh & Organic|',
      status: 'active',
      image: 'uploads/products/botton_mushroom_pickle.jpg',
      created: '2025-06-30 12:12:10'
    },
    {
      id: 29,
      name: 'Button Mushroom Spawn 1kg ',
      price: 199,
      discount: 80,
      final_price: 119,
      discripction: '100% pure and fresh botton mushroom Spawn| Grow Botton Mushroom 😊|',
      status: 'active',
      image: 'uploads/products/botton_oyster_spawn.jpg',
      created: '2025-06-30 12:14:03'
    },
    {
      id: 30,
      name: 'Oyster Mushroom Spawn 1kg ',
      price: 199,
      discount: 80,
      final_price: 119,
      discripction: '100% pure and fresh Oyster mushroom Spawn| Grow Oyster all Varieties|',
      status: 'active',
      image: 'uploads/products/botton_oyster_spawn.jpg',
      created: '2025-06-30 12:16:36'
    },
    {
      id: 31,
      name: 'Milky Mushroom Spawn 1kg ',
      price: 199,
      discount: 80,
      final_price: 119,
      discripction: '100% pure and fresh Milky Mushroom Spawn| Grow your Milky 🤭|',
      status: 'active',
      image: 'uploads/products/botton_oyster_spawn.jpg',
      created: '2025-06-30 12:21:33'
    },
    {
      id: 32,
      name: 'Button Mushroom Plastic Bags per packet ',
      price: 199,
      discount: 20,
      final_price: 179,
      discripction: 'Botton Mushroom Plastic Bags per packet 60 plastic bags',
      status: 'active',
      image: 'uploads/products/plastic_bags.jpg',
      created: '2025-06-30 12:25:18'
    },
    {
      id: 33,
      name: 'Oyster Mushroom Plastic Bags per packet ',
      price: 199,
      discount: 20,
      final_price: 179,
      discripction: 'Oyster Mushroom Plastic Bags per packet 60 plastic bags ',
      status: 'active',
      image: 'uploads/products/1d137b2d-eb42-4692-ac87-10ab66c523c8.jpg',
      created: '2025-06-30 12:26:48'
    },
    {
      id: 34,
      name: 'Formaline Sterilize Liquid 1ltr',
      price: 199,
      discount: 50,
      final_price: 149,
      discripction: '100% pure and original formaline Sterilize Liquid ',
      status: 'active',
      image: 'uploads/products/formalin.jpg',
      created: '2025-06-30 12:29:31'
    },
    {
      id: 35,
      name: 'Button Mushroom Compost Bags ',
      price: 179,
      discount: 50,
      final_price: 129,
      discripction: '100% fresh Botton Mushroom compost bags | per bag |',
      status: 'active',
      image: 'uploads/products/botton_mushroom_compost_bags.jpg',
      created: '2025-06-30 12:36:05'
    },
    {
      id: 36,
      name: 'Oyster Mushroom Compost Bags ',
      price: 119,
      discount: 50,
      final_price: 69,
      discripction: '100% pure and fresh Oyster mushroom Compost Bags| per bag |',
      status: 'active',
      image: 'uploads/products/oyster_mushroom_compost_bags.jpg',
      created: '2025-06-30 12:38:13'
    }
  ],

  trainers: [
    {
      id: 1,
      name: 'Mr. Somesh Sharma ',
      designation: 'Co-Founder',
      mobile_number: '8504893778',
      twitter_link: 'https://www.instagram.com/',
      fb_link: 'https://www.instagram.com/',
      linkedin_link: 'https://www.linkedin.com/in/somesh-sharma-ab2969247?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
      image: '1752511037.752287_someshsharma_team.jpg',
      created_at: '2025-05-16 02:52:37'
    },
    {
      id: 2,
      name: 'Dr. Rajkumar Sharma',
      designation: 'Co-Founder',
      mobile_number: '8504893778',
      twitter_link: 'https://www.instagram.com/',
      fb_link: 'https://www.instagram.com/',
      linkedin_link: 'https://www.linkedin.com/in/somesh-sharma-ab2969247?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
      image: '1752513951.645127_rajkumarsharma_team.jpg',
      created_at: '2025-05-16 02:52:37'
    },
    {
      id: 3,
      name: 'Mr. Deepak Kumawat ',
      designation: 'Managing & Support ',
      mobile_number: '7727880048',
      twitter_link: 'https://www.instagram.com/',
      fb_link: 'https://www.instagram.com/',
      linkedin_link: '',
      image: '1752511456.772381_deepakkumawat_team.jpg',
      created_at: '2025-05-16 02:52:37'
    }
  ],

  sliders: [
    {
      id: 1,
      title: 'Grow Fresh, Eat Pure',
      subtitle: 'Organic mushroom farming made simple and sustainable.',
      image: 'uploads/slider_images/slider.jpg',
      status: 'active',
      created_at: '2025-05-15 21:13:15'
    },
    {
      id: 2,
      title: 'From Spore to Success',
      subtitle: 'Master the art of mushroom cultivation with our expert training and resources.',
      image: 'uploads/slider_images/slider1.jpg',
      status: 'active',
      created_at: '2025-05-15 21:13:15'
    },
    {
      id: 3,
      title: 'Harvest Health Naturally',
      subtitle: 'Supplying fresh, chemical-free mushrooms straight from our farm to your plate.',
      image: 'uploads/slider_images/wp12604968-mushroom-autumn-wallpapers.jpg',
      status: 'active',
      created_at: '2025-05-15 21:13:15'
    }
  ],

  contacts: [
    {
      id: 1,
      name: 'deepak kumawat',
      email: 'deepakkumawat1752@gmail.com',
      subject: 'test',
      message: 'gffgff'
    },
    {
      id: 2,
      name: 'deepak kumawat',
      email: 'deepakkumawat1752@gmail.com',
      subject: 'sasasas',
      message: 'ssssssssssssssssssssss'
    },
    {
      id: 3,
      name: 'Deepak',
      email: 'deepakkumawat1752@gmail.com',
      subject: 'Tttt',
      message: 'Hiii'
    },
    {
      id: 4,
      name: 'Premprakash kumawat',
      email: 'kumawatpremprakash4@gmail.com',
      subject: 'Checking website ',
      message: 'Checking website '
    },
    {
      id: 5,
      name: 'Bhupendra Kashyap ',
      email: 'bhupendrakashyap53@gmail.com',
      subject: 'Mushroom Farm ',
      message: 'Mushroom Farm '
    },
    {
      id: 6,
      name: 'Bhargish Vaghasia',
      email: 'bhargishvaghasia2026@gmail.com',
      subject: 'Training ',
      message: 'Join training '
    }
  ],

  admins: [
    {
      id: 1,
      brand_name: 'DryMate Mushrooms ',
      email: 'DryMate@example.com',
      mobile_number: '+919636642396',
      address: '',
      twiter_link: 'https://x.com/account/access',
      linkedin_link: 'https://www.linkedin.com/in/somesh-sharma-ab2969247?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
      fb_link: 'https://facebook.com/yourusername',
      insta_link: 'https://www.instagram.com/drymatemushroom?igsh=YzVsbGh3cjJqaTh3',
      youtube_link: 'https://www.youtube.com/',
      expirence_in_year: 5,
      complet_project_numbers: 20,
      happy_clint_numbers: 50,
      created_at: '2025-05-16 01:08:17'
    }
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

async function migrateUsers() {
  try {
    console.log('👥 Migrating users...');
    
    for (const userData of mysqlData.users) {
      const user = new User({
        firstName: userData.first_name,
        lastName: userData.last_name,
        email: userData.email,
        password: userData.password, // Already hashed from MySQL
        mobile: userData.mobile,
        age: userData.age,
        gender: userData.gender?.toLowerCase(),
        role: userData.role,
        createdAt: new Date(userData.created_at)
      });

      // Skip password hashing since it's already hashed
      user.isModified = () => false;
      await user.save();
    }
    
    console.log(`✅ Migrated ${mysqlData.users.length} users`);
  } catch (error) {
    console.error('❌ Error migrating users:', error);
    throw error;
  }
}

async function migrateProducts() {
  try {
    console.log('🍄 Migrating products...');
    
    for (const productData of mysqlData.products) {
      const product = new Product({
        name: productData.name,
        price: productData.price,
        discount: productData.discount,
        finalPrice: productData.final_price,
        description: productData.discripction,
        status: productData.status,
        image: {
          url: null, // Will be updated when images are migrated to Cloudinary
          publicId: null
        },
        createdAt: new Date(productData.created)
      });

      await product.save();
    }
    
    console.log(`✅ Migrated ${mysqlData.products.length} products`);
  } catch (error) {
    console.error('❌ Error migrating products:', error);
    throw error;
  }
}

async function migrateTrainers() {
  try {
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
          url: null, // Will be updated when images are migrated to Cloudinary
          publicId: null
        },
        createdAt: new Date(trainerData.created_at)
      });

      await trainer.save();
    }
    
    console.log(`✅ Migrated ${mysqlData.trainers.length} trainers`);
  } catch (error) {
    console.error('❌ Error migrating trainers:', error);
    throw error;
  }
}

async function migrateSliders() {
  try {
    console.log('🖼️ Migrating sliders...');
    
    for (const sliderData of mysqlData.sliders) {
      const slider = new Slider({
        title: sliderData.title,
        subtitle: sliderData.subtitle,
        image: {
          url: null, // Will be updated when images are migrated to Cloudinary
          publicId: null
        },
        status: sliderData.status,
        createdAt: new Date(sliderData.created_at)
      });

      await slider.save();
    }
    
    console.log(`✅ Migrated ${mysqlData.sliders.length} sliders`);
  } catch (error) {
    console.error('❌ Error migrating sliders:', error);
    throw error;
  }
}

async function migrateContacts() {
  try {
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
  } catch (error) {
    console.error('❌ Error migrating contacts:', error);
    throw error;
  }
}

async function migrateAdmins() {
  try {
    console.log('👑 Migrating admin data...');
    
    for (const adminData of mysqlData.admins) {
      // Create a default admin password (you should change this)
      const defaultPassword = 'admin123456';
      const hashedPassword = await bcrypt.hash(defaultPassword, 12);
      
      const admin = new Admin({
        name: adminData.brand_name,
        email: adminData.email,
        password: hashedPassword,
        role: 'admin',
        permissions: ['read', 'write', 'delete', 'manage_users', 'manage_products', 'manage_trainers'],
        isActive: true,
        createdAt: new Date(adminData.created_at)
      });

      await admin.save();
    }
    
    console.log(`✅ Migrated ${mysqlData.admins.length} admin records`);
    console.log('⚠️  Default admin password is "admin123456" - Please change it after migration!');
  } catch (error) {
    console.error('❌ Error migrating admins:', error);
    throw error;
  }
}

async function runMigration() {
  try {
    console.log('🚀 Starting MySQL to MongoDB migration...\n');
    
    await connectToMongoDB();
    
    // Ask user if they want to clear existing data
    const readline = require('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
    
    const clearData = await new Promise((resolve) => {
      rl.question('Do you want to clear existing MongoDB data? (y/N): ', (answer) => {
        resolve(answer.toLowerCase() === 'y' || answer.toLowerCase() === 'yes');
      });
    });
    
    rl.close();
    
    if (clearData) {
      await clearExistingData();
    }
    
    // Run migrations
    await migrateUsers();
    await migrateProducts();
    await migrateTrainers();
    await migrateSliders();
    await migrateContacts();
    await migrateAdmins();
    
    console.log('\n🎉 Migration completed successfully!');
    console.log('\n📋 Migration Summary:');
    console.log(`   Users: ${mysqlData.users.length}`);
    console.log(`   Products: ${mysqlData.products.length}`);
    console.log(`   Trainers: ${mysqlData.trainers.length}`);
    console.log(`   Sliders: ${mysqlData.sliders.length}`);
    console.log(`   Contacts: ${mysqlData.contacts.length}`);
    console.log(`   Admins: ${mysqlData.admins.length}`);
    
    console.log('\n⚠️  Important Notes:');
    console.log('   1. Images are not migrated yet - they need to be uploaded to Cloudinary');
    console.log('   2. Default admin password is "admin123456" - Please change it!');
    console.log('   3. User passwords are preserved from MySQL (bcrypt hashed)');
    console.log('   4. Run the image migration script next to upload images to Cloudinary');
    
  } catch (error) {
    console.error('❌ Migration failed:', error);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 MongoDB connection closed');
    process.exit(0);
  }
}

// Run migration if this file is executed directly
if (require.main === module) {
  runMigration();
}

module.exports = { runMigration, mysqlData };