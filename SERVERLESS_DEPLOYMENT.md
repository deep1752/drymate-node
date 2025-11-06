# Serverless Deployment Guide

## Changes Made for Vercel Serverless

### 1. Created `/api/index.js`
- Main serverless entry point
- Handles all API routes with `/api` prefix
- Optimized MongoDB connection with connection pooling
- Removed `app.listen()` for serverless compatibility

### 2. Updated `vercel.json`
- Changed build source to `api/index.js`
- Added proper routing for serverless functions
- Added function configuration with 30s timeout

### 3. Database Connection Optimization
- Updated `config/database.js` with connection caching
- Created `middleware/database.js` for connection management
- Added proper connection pooling settings

### 4. Added Health Check
- `/api/health` endpoint for monitoring
- Database connection status check

## Deployment Steps

1. **Environment Variables**
   Make sure these are set in Vercel dashboard:
   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   CLOUDINARY_CLOUD_NAME=your_cloudinary_name
   CLOUDINARY_API_KEY=your_cloudinary_key
   CLOUDINARY_API_SECRET=your_cloudinary_secret
   NODE_ENV=production
   ```

2. **Deploy to Vercel**
   ```bash
   vercel --prod
   ```

3. **Test Endpoints**
   - Health check: `https://your-domain.vercel.app/api/health`
   - Get products: `https://your-domain.vercel.app/api/product/get_all`

## API Routes

All routes now have `/api` prefix:

- `GET /api/product/get_all` - Get all products
- `GET /api/product/get_by_id/:product_id` - Get product by ID
- `POST /api/product/post` - Create product (admin only)
- `PUT /api/product/update/:product_id` - Update product (admin only)
- `DELETE /api/product/delete/:product_id` - Delete product (admin only)

## Important Notes

- All routes now require `/api` prefix
- Database connections are cached for better performance
- Function timeout is set to 30 seconds
- CORS is configured for all origins (configure for production)
- Rate limiting is enabled (100 requests per 15 minutes per IP)

## Troubleshooting

If you still get 500 errors:
1. Check Vercel function logs
2. Verify environment variables are set
3. Test the health endpoint first
4. Check MongoDB connection string format