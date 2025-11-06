# API Testing Guide

This guide provides comprehensive instructions for testing the Drymate API using Postman.

## Setup Instructions

### 1. Import Postman Collection
1. Open Postman
2. Click "Import" button
3. Select `Drymate_API_Collection.postman_collection.json`
4. Import `Drymate_Environment.postman_environment.json` as environment

### 2. Environment Configuration
Set the following variables in your Postman environment:
- `base_url`: `http://localhost:8000` (for local testing)
- `auth_token`: Will be automatically set after login
- Other IDs will be set manually during testing

## API Endpoints Overview

### Authentication Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/register` | Register new user | No |
| POST | `/auth/login` | Login user/admin | No |

### User Management Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/users/profile` | Get current user profile | Yes |
| GET | `/users/` | Get all users | Admin |
| GET | `/users/get/{user_id}` | Get user by ID | Yes |
| PUT | `/users/update/{user_id}` | Update user profile | Yes |
| PUT | `/users/update-password/{user_id}` | Update password | Yes |
| DELETE | `/users/delete/{user_id}` | Delete user | Admin |

### Product Management Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/product/get_all` | Get all products | No |
| GET | `/product/get_by_id/{product_id}` | Get product by ID | No |
| POST | `/product/post` | Create product | Admin |
| PUT | `/product/update/{product_id}` | Update product | Admin |
| DELETE | `/product/delete/{product_id}` | Delete product | Admin |

### Trainer Management Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/trainer/get_all` | Get all trainers | No |
| GET | `/trainer/get_by_id/{trainer_id}` | Get trainer by ID | No |
| POST | `/trainer/` | Create trainer | Admin |
| PUT | `/trainer/update/{trainer_id}` | Update trainer | Admin |
| DELETE | `/trainer/delete/{trainer_id}` | Delete trainer | Admin |

### Slider Management Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/slider/get` | Get all sliders | No |
| GET | `/slider/get/{slider_id}` | Get slider by ID | No |
| POST | `/slider/post` | Create slider | Admin |
| PUT | `/slider/update/{slider_id}` | Update slider | Admin |
| DELETE | `/slider/delete/{slider_id}` | Delete slider | Admin |

### Contact Management Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/contact/post` | Create contact message | No |
| GET | `/contact/get` | Get all contacts | Admin |
| GET | `/contact/get/{contact_id}` | Get contact by ID | Admin |
| PUT | `/contact/update/{contact_id}` | Update contact status | Admin |
| DELETE | `/contact/delete/{contact_id}` | Delete contact | Admin |

### Admin Management Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/admin/get_ll` | Get all admins | Admin |
| GET | `/admin/get_by_id/{admin_id}` | Get admin by ID | Admin |
| POST | `/admin/post` | Create admin | Admin |
| PUT | `/admin/update/{admin_id}` | Update admin | Admin |
| DELETE | `/admin/delete/{admin_id}` | Delete admin | Admin |

## Testing Workflow

### Step 1: Basic Setup
1. Start the Node.js server: `npm run dev`
2. Verify server is running: Test the root endpoint `/`

### Step 2: User Registration and Authentication
1. **Register a new user** using `/auth/register`
   ```json
   {
     "firstName": "John",
     "lastName": "Doe",
     "email": "john.doe@example.com",
     "password": "password123",
     "mobile": "1234567890",
     "age": 25,
     "gender": "male",
     "role": "customer"
   }
   ```

2. **Login** using `/auth/login`
   ```json
   {
     "email": "john.doe@example.com",
     "password": "password123"
   }
   ```
   - The auth token will be automatically saved to environment variables

### Step 3: Test User Management
1. **Get user profile** using `/users/profile`
2. **Update user profile** using `/users/update/{user_id}`
3. **Change password** using `/users/update-password/{user_id}`

### Step 4: Test Public Endpoints
1. **Get all products** using `/product/get_all`
2. **Get all trainers** using `/trainer/get_all`
3. **Get all sliders** using `/slider/get`

### Step 5: Test Contact Form
1. **Submit contact form** using `/contact/post`
   ```json
   {
     "name": "John Customer",
     "email": "customer@example.com",
     "subject": "Inquiry about membership",
     "message": "I would like to know more about your membership plans."
   }
   ```

### Step 6: Admin Operations (Requires Admin Account)
To test admin operations, you'll need to:
1. Create an admin account manually in the database, or
2. Modify a user's role to 'admin' in the database

#### Test Product Management
1. **Create product** with image upload using `/product/post`
2. **Update product** using `/product/update/{product_id}`
3. **Delete product** using `/product/delete/{product_id}`

#### Test Trainer Management
1. **Create trainer** with image upload using `/trainer/`
2. **Update trainer** using `/trainer/update/{trainer_id}`
3. **Delete trainer** using `/trainer/delete/{trainer_id}`

#### Test Slider Management
1. **Create slider** with image upload using `/slider/post`
2. **Update slider** using `/slider/update/{slider_id}`
3. **Delete slider** using `/slider/delete/{slider_id}`

## Image Upload Testing

For endpoints that require image uploads (products, trainers, sliders):
1. Use form-data in Postman
2. Add text fields for other parameters
3. Add file field for image upload
4. Select an image file from your computer

### Supported Image Formats
- JPG, JPEG
- PNG
- GIF
- WEBP
- Maximum size: 5MB

## Response Format Compatibility

All responses maintain compatibility with the original FastAPI format:

### Success Response Example
```json
{
  "id": "64f8a1b2c3d4e5f6a7b8c9d0",
  "name": "Product Name",
  "price": 99.99,
  "discount": 10,
  "final_price": 89.99,
  "discripction": "Product description",
  "status": "active",
  "image": "https://res.cloudinary.com/...",
  "created": "2023-09-06T10:30:00.000Z",
  "updated_at": "2023-09-06T10:30:00.000Z"
}
```

### Error Response Example
```json
{
  "detail": "Product not found"
}
```

## Environment Variables for Testing

### Local Development
```
base_url = http://localhost:8000
```

### Production/Staging
```
base_url = https://your-production-domain.com
```

## Common Test Scenarios

### 1. Authentication Flow
- Register → Login → Access Protected Route
- Invalid credentials → Error handling
- Token expiration → Re-authentication

### 2. CRUD Operations
- Create → Read → Update → Delete
- Validation errors → Proper error responses
- Unauthorized access → 403/401 responses

### 3. Image Upload Flow
- Upload with valid image → Success
- Upload without image (where required) → Error
- Upload with invalid format → Error
- Update with new image → Old image deleted from Cloudinary

### 4. Pagination Testing
- Test with different page and limit values
- Verify total count and pagination metadata

### 5. Search and Filtering
- Test search functionality with various keywords
- Test status filtering (active/inactive)

## Troubleshooting

### Common Issues
1. **Server not responding**: Check if Node.js server is running
2. **Authentication errors**: Verify token is set in environment
3. **Image upload fails**: Check file size and format
4. **Database errors**: Verify MongoDB connection
5. **Cloudinary errors**: Check Cloudinary credentials

### Debug Tips
1. Check server console for error logs
2. Verify environment variables are set correctly
3. Test with simple requests first (GET endpoints)
4. Use Postman console to debug request/response

## Performance Testing

### Load Testing Recommendations
1. Test concurrent user registrations
2. Test multiple image uploads simultaneously
3. Test database query performance with large datasets
4. Monitor Cloudinary usage and limits

### Monitoring
- Server response times
- Database query performance
- Cloudinary bandwidth usage
- Memory and CPU usage

This testing guide ensures comprehensive coverage of all API endpoints while maintaining compatibility with your original FastAPI implementation.