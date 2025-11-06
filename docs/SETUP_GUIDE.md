# Quick Setup Guide

Follow these steps to migrate your FastAPI project to Node.js Express with MongoDB and Cloudinary.

## Prerequisites

1. **Node.js** (v16 or higher)
2. **MongoDB Atlas** account (or local MongoDB)
3. **Cloudinary** account
4. Your MySQL database backup file

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Configure Environment Variables

Make sure your `.env` file has all required variables:

```env
# Server Configuration
PORT=8000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb+srv://deepakkumawat1751:Deepak%401751@cluster0.a4dmnoa.mongodb.net/Drymate

# JWT Configuration
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=24h

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=dmzbkumfy
CLOUDINARY_API_KEY=273894885131432
CLOUDINARY_API_SECRET=q3XBMPR1ewBwwhnjSve-jl1jEP8

# Email Configuration (optional)
EMAIL_ADDRESS=deepakkumawat1751@gmail.com
EMAIL_PASSWORD=ljklzrzxpuqciiay
```

## Step 3: Run Data Migration

Choose one of these migration options:

### Option A: Quick Migration (Recommended)
```bash
npm run migrate
```
This will:
- Clear existing MongoDB data
- Migrate all users, products, trainers, sliders, contacts
- Create admin account (admin@drymate.com / admin123456)
- Use placeholder images

### Option B: Full Migration with Images
```bash
npm run migrate-full
```
This will:
- Run data migration
- Attempt to upload images to Cloudinary (requires local image files)

### Option C: Images Only (after data migration)
```bash
npm run migrate-images
```

## Step 4: Start the Server

```bash
npm run dev
```

The server will start on `http://localhost:8000`

## Step 5: Test the API

```bash
npm test
```

This will run basic API tests to ensure everything is working.

## Step 6: Login Credentials

After migration, you can use these accounts:

### Admin Account
- **Email**: `admin@drymate.com`
- **Password**: `admin123456`
- **Role**: admin

### Existing User Accounts
Your original users from MySQL are preserved with their original passwords:
- `deepakkumawat1751@gmail.com` (admin role)
- `deepakkumawat1752@gmail.com` (customer role)
- `deepakkumawat175@gmail.com` (customer role)

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user/admin

### Products (Public)
- `GET /product/get_all` - Get all products
- `GET /product/get_by_id/:id` - Get product by ID

### Products (Admin Only)
- `POST /product/post` - Create product (with image upload)
- `PUT /product/update/:id` - Update product
- `DELETE /product/delete/:id` - Delete product

### Trainers (Public)
- `GET /trainer/get_all` - Get all trainers
- `GET /trainer/get_by_id/:id` - Get trainer by ID

### Trainers (Admin Only)
- `POST /trainer/` - Create trainer (with image upload)
- `PUT /trainer/update/:id` - Update trainer
- `DELETE /trainer/delete/:id` - Delete trainer

### Sliders (Public)
- `GET /slider/get` - Get all sliders

### Sliders (Admin Only)
- `POST /slider/post` - Create slider (with image upload)
- `PUT /slider/update/:id` - Update slider
- `DELETE /slider/delete/:id` - Delete slider

### Users
- `GET /users/profile` - Get current user profile (authenticated)
- `PUT /users/update/:id` - Update user profile
- `GET /users/` - Get all users (admin only)

### Contact
- `POST /contact/post` - Create contact message (public)
- `GET /contact/get` - Get all contacts (admin only)

## Image Upload

All image uploads now use Cloudinary:
- Images are automatically optimized
- CDN delivery for fast loading
- Automatic backup and storage

### Upload Format
When uploading images via API, use `multipart/form-data` with field name `image`.

Example with curl:
```bash
curl -X POST http://localhost:8000/product/post \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "name=Test Product" \
  -F "price=100" \
  -F "description=Test description" \
  -F "image=@/path/to/image.jpg"
```

## Troubleshooting

### MongoDB Connection Issues
- Verify your MongoDB URI is correct
- Check if your IP is whitelisted in MongoDB Atlas
- Ensure network connectivity

### Cloudinary Issues
- Verify your Cloudinary credentials
- Check API key permissions
- Ensure images are in supported formats (jpg, png, gif, webp)

### Migration Issues
- Ensure MongoDB is empty before migration
- Check console logs for specific errors
- Verify all environment variables are set

### Image Upload Issues
- Check file size (max 5MB)
- Verify supported formats
- Ensure proper authentication for admin endpoints

## Production Deployment

### Vercel Deployment
```bash
npm install -g vercel
vercel --prod
```

### Environment Variables for Production
Set these in your deployment platform:
- `MONGODB_URI`
- `JWT_SECRET`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `NODE_ENV=production`

## Next Steps

1. **Update Frontend**: Modify your frontend to use the new API endpoints
2. **Test Thoroughly**: Test all functionality with real data
3. **Security**: Change default passwords and review security settings
4. **Monitoring**: Set up logging and monitoring for production
5. **Backup**: Set up regular database backups

## Support

If you encounter any issues:
1. Check the console logs
2. Verify environment variables
3. Test individual endpoints with Postman
4. Review the migration logs

The migration preserves all your original data while upgrading to modern technologies with better scalability and features.