# Drymate Backend API

A Node.js Express API with MongoDB and Cloudinary integration for the Drymate application.

## Features

- **Authentication & Authorization**: JWT-based auth with role-based access control
- **Image Upload**: Cloudinary integration for all image uploads (products, trainers, sliders)
- **MongoDB**: NoSQL database with Mongoose ODM
- **Security**: Helmet, CORS, rate limiting, input validation
- **RESTful API**: Clean REST endpoints with proper HTTP status codes

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Image Storage**: Cloudinary
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Express Validator
- **Security**: Helmet, CORS, bcryptjs

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with the following variables:
   ```env
   PORT=8000
   NODE_ENV=development
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   JWT_EXPIRES_IN=24h
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   EMAIL_ADDRESS=your_email
   EMAIL_PASSWORD=your_email_password
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user/admin

### Users
- `GET /users/profile` - Get current user profile
- `PUT /users/update/:userId` - Update user profile
- `PUT /users/update-password/:userId` - Update user password
- `GET /users/` - Get all users (admin only)
- `GET /users/get/:userId` - Get user by ID
- `DELETE /users/delete/:userId` - Delete user (admin only)

### Products
- `GET /product/get_all` - Get all products (public)
- `GET /product/get_by_id/:productId` - Get product by ID (public)
- `POST /product/post` - Create product (admin only)
- `PUT /product/update/:productId` - Update product (admin only)
- `DELETE /product/delete/:productId` - Delete product (admin only)

### Trainers
- `GET /trainer/get_all` - Get all trainers (public)
- `GET /trainer/get_by_id/:trainerId` - Get trainer by ID (public)
- `POST /trainer/` - Create trainer (admin only)
- `PUT /trainer/update/:trainerId` - Update trainer (admin only)
- `DELETE /trainer/delete/:trainerId` - Delete trainer (admin only)

### Sliders
- `GET /slider/get` - Get all sliders (public)
- `GET /slider/get/:sliderId` - Get slider by ID (public)
- `POST /slider/post` - Create slider (admin only)
- `PUT /slider/update/:sliderId` - Update slider (admin only)
- `DELETE /slider/delete/:sliderId` - Delete slider (admin only)

### Contact
- `POST /contact/post` - Create contact message (public)
- `GET /contact/get` - Get all contact messages (admin only)
- `GET /contact/get/:contactId` - Get contact by ID (admin only)
- `PUT /contact/update/:contactId` - Update contact status (admin only)
- `DELETE /contact/delete/:contactId` - Delete contact (admin only)

### Admin
- `POST /admin/create` - Create admin (admin only)
- `GET /admin/get` - Get all admins (admin only)
- `GET /admin/get/:adminId` - Get admin by ID (admin only)
- `PUT /admin/update/:adminId` - Update admin (admin only)
- `PUT /admin/update-password/:adminId` - Update admin password (admin only)
- `DELETE /admin/delete/:adminId` - Delete admin (admin only)

## Image Upload

All image uploads are handled through Cloudinary:
- **Products**: Uploaded to `drymate/products/` folder
- **Trainers**: Uploaded to `drymate/trainers/` folder
- **Sliders**: Uploaded to `drymate/sliders/` folder

Images are automatically optimized and resized to 1000x1000px with quality optimization.

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Rate limiting (100 requests per 15 minutes)
- Input validation and sanitization
- CORS protection
- Helmet security headers
- MongoDB injection protection

## Development

```bash
# Install dependencies
npm install

# Start development server with nodemon
npm run dev

# Start production server
npm start
```

## Environment Variables

Make sure to set all required environment variables in your `.env` file before running the application.

## Migration from FastAPI

This Node.js version maintains the same API structure as the original FastAPI version but with the following improvements:

1. **Cloudinary Integration**: All images are now stored in Cloudinary instead of local uploads folder
2. **MongoDB**: Switched from MySQL to MongoDB for better scalability
3. **Enhanced Security**: Added comprehensive security middleware
4. **Better Error Handling**: Improved error responses and logging
5. **Input Validation**: Comprehensive validation for all endpoints