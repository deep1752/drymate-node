const { runMigration } = require('./migrate-mysql-to-mongodb');
const { runImageMigration } = require('./migrate-images-to-cloudinary');

async function runCompleteMigration() {
  try {
    console.log('🚀 Starting complete migration from MySQL to MongoDB with Cloudinary...\n');
    
    console.log('Step 1: Migrating data from MySQL to MongoDB');
    console.log('=' .repeat(50));
    await runMigration();
    
    console.log('\n\nStep 2: Migrating images to Cloudinary');
    console.log('=' .repeat(50));
    await runImageMigration();
    
    console.log('\n🎉 Complete migration finished successfully!');
    console.log('\n📋 What was migrated:');
    console.log('   ✅ Users with preserved passwords');
    console.log('   ✅ Products with descriptions and pricing');
    console.log('   ✅ Trainers with contact information');
    console.log('   ✅ Sliders with titles and subtitles');
    console.log('   ✅ Contact messages');
    console.log('   ✅ Admin data');
    console.log('   ✅ Images uploaded to Cloudinary');
    
    console.log('\n⚠️  Important reminders:');
    console.log('   1. Change the default admin password: "admin123456"');
    console.log('   2. Test all API endpoints');
    console.log('   3. Verify images are loading correctly');
    console.log('   4. Update your frontend to use the new API');
    
  } catch (error) {
    console.error('❌ Complete migration failed:', error);
    process.exit(1);
  }
}

// Run complete migration if this file is executed directly
if (require.main === module) {
  runCompleteMigration();
}

module.exports = { runCompleteMigration };