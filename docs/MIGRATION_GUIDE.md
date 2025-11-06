# Migration Guide: FastAPI to Node.js Express

This guide explains the migration from your FastAPI Python backend to Node.js Express with MongoDB and Cloudinary.

## Key Changes

### 1. Database Migration: MySQL → MongoDB

**Before (FastAPI + MySQL):**
```python
# SQLAlchemy models with MySQL
class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    first_name = Column(String(100), nullable=False)
```

**After (Node.js + MongoDB):**
```javascript
// Mongoose models with MongoDB
const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    maxlength: [100, 'First name cannot exceed 100 characters']
  }
});
```

### 2. Image Storage: Local Files → Cloudinary

**Before (FastAPI):**
```python
# Local file storage
UPLOAD_DIR = "uploads/products"
file_location = f"{UPLOAD_DIR}/{image.filename}"
with open(file_location, "wb") as buffer:
    shutil.copyfileobj(image.file, buffer)
```

**After (Node.js + Cloudinary):**
```javascript
// Cloudinary storage
const { productUpload } = require('../config/cloudinary');
// Images automatically uploaded to Cloudinary
// URLs stored in database: { url: string, publicId: string }
```

### 3. Authentication: Same JWT Approach

**Before (FastAPI):**
```python
from jose import JWTError, jwt
token = jwt.encode({"sub": str(user.id)}, SECRET_KEY, algorithm=ALGORITHM)
```

**After (Node.js):**
```javascript
const jwt = require('jsonwebtoken');
const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
  expiresIn: process.env.JWT_EXPIRES_IN
});
```

## API Endpoint Mapping

| FastAPI Endpoint | Node.js Express Endpoint | Changes |
|------------------|--------------------------|---------|
| `POST /auth/register` | `POST /auth/register` | ✅ Same |
| `POST /auth/login` | `POST /auth/login` | ✅ Same |
| `GET /users/profile` | `GET /users/profile` | ✅ Same |
| `GET /product/get_all` | `GET /product/get_all` | ✅ Same |
| `POST /product/post` | `POST /product/post` | 🔄 Now uses Cloudinary |
| `GET /trainer/get_all` | `GET /trainer/get_all` | ✅ Same |
| `POST /trainer/` | `POST /trainer/` | 🔄 Now uses Cloudinary |
| `GET /slider/get` | `GET /slider/get` | ✅ Same |
| `POST /slider/post` | `POST /slider/post` | 🔄 Now uses Cloudinary |

## Data Migration Steps

### 1. Export Data from MySQL

```sql
-- Export users
SELECT * FROM users INTO OUTFILE '/tmp/users.csv' 
FIELDS TERMINATED BY ',' 
ENCLOSED BY '"' 
LINES TERMINATED BY '\n';

-- Export products
SELECT * FROM products INTO OUTFILE '/tmp/products.csv' 
FIELDS TERMINATED BY ',' 
ENCLOSED BY '"' 
LINES TERMINATED BY '\n';

-- Export trainers
SELECT * FROM trainers INTO OUTFILE '/tmp/trainers.csv' 
FIELDS TERMINATED BY ',' 
ENCLOSED BY '"' 
LINES TERMINATED BY '\n';

-- Export sliders
SELECT * FROM sliders INTO OUTFILE '/tmp/sliders.csv' 
FIELDS TERMINATED BY ',' 
ENCLOSED BY '"' 
LINES TERMINATED BY '\n';
```

### 2. Create Migration Script

```javascript
// migration.js
const mongoose = require('mongoose');
const csv = require('csv-parser');
const fs = require('fs');
const User = require('./models/User');
const Product = require('./models/Product');
// ... other models

async function migrateUsers() {
  const users = [];
  
  fs.createReadStream('users.csv')
    .pipe(csv())
    .on('data', (row) => {
      users.push({
        firstName: row.first_name,
        lastName: row.last_name,
        email: row.email,
        // Note: passwords need to be re-hashed for bcryptjs
        mobile: row.mobile,
        age: row.age,
        gender: row.gender,
        role: row.role
      });
    })
    .on('end', async () => {
      await User.insertMany(users);
      console.log('Users migrated successfully');
    });
}
```

### 3. Image Migration to Cloudinary

```javascript
// migrate-images.js
const cloudinary = require('cloudinary').v2;
const fs = require('fs');
const path = require('path');

async function migrateImages() {
  const uploadDir = './backend/uploads';
  
  // Migrate product images
  const productImages = fs.readdirSync(path.join(uploadDir, 'products'));
  
  for (const image of productImages) {
    try {
      const result = await cloudinary.uploader.upload(
        path.join(uploadDir, 'products', image),
        { folder: 'drymate/products' }
      );
      
      // Update product record with new Cloudinary URL
      await Product.updateOne(
        { image: `/uploads/products/${image}` },
        { 
          image: {
            url: result.secure_url,
            publicId: result.public_id
          }
        }
      );
    } catch (error) {
      console.error(`Failed to migrate image ${image}:`, error);
    }
  }
}
```

## Environment Variables Update

**Before (.env):**
```env
DATABASE_URL=mysql+pymysql://user:pass@host:3306/db
SECRET_KEY=your_secret_key
```

**After (.env):**
```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## Testing the Migration

1. **Start the new Node.js server:**
   ```bash
   npm run dev
   ```

2. **Run the test script:**
   ```bash
   node test-api.js
   ```

3. **Test image uploads:**
   - Use Postman or similar tool
   - Test product, trainer, and slider image uploads
   - Verify images appear in Cloudinary dashboard

## Deployment

### Vercel Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Environment Variables in Vercel
Add these in your Vercel dashboard:
- `MONGODB_URI`
- `JWT_SECRET`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

## Benefits of the Migration

1. **Scalability**: MongoDB scales better than MySQL for document-based data
2. **Image Management**: Cloudinary provides automatic optimization, CDN, and transformations
3. **Performance**: Node.js async nature handles concurrent requests better
4. **Ecosystem**: Rich npm ecosystem with many packages
5. **Deployment**: Easier deployment options with Vercel, Netlify, etc.

## Rollback Plan

If you need to rollback:
1. Keep the original FastAPI code
2. Export data from MongoDB back to MySQL
3. Download images from Cloudinary to local storage
4. Switch DNS back to FastAPI server

## Support

If you encounter issues during migration:
1. Check the logs in the Node.js console
2. Verify MongoDB connection
3. Test Cloudinary credentials
4. Ensure all environment variables are set correctly