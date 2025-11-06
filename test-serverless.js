// Simple test to verify serverless setup
const app = require('./api/index.js');

console.log('✅ Serverless app loaded successfully');
console.log('📋 Available routes:');
console.log('  GET  /api/health - Health check');
console.log('  GET  /api/product/get_all - Get all products');
console.log('  GET  /api/product/get_by_id/:id - Get product by ID');
console.log('  POST /api/product/post - Create product (admin)');
console.log('  PUT  /api/product/update/:id - Update product (admin)');
console.log('  DELETE /api/product/delete/:id - Delete product (admin)');

module.exports = app;