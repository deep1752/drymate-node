const Product = require('../models/Product');
const { cloudinary } = require('../config/cloudinary');

// Get all products (public)
const getAllProducts = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', status = 'active' } = req.query;
    
    const query = {
      ...(search && {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } }
        ]
      }),
      ...(status && { status })
    };

    const products = await Product.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const formattedProducts = products.map(product => ({
      id: product._id,
      name: product.name,
      price: product.price,
      discount: product.discount,
      final_price: product.finalPrice,
      discripction: product.description, // Keep original typo for compatibility
      status: product.status,
      image: product.image?.url || null,
      created: product.createdAt,
      updated_at: product.updatedAt
    }));

    res.json(formattedProducts);
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

// Get product by ID (public)
const getProductById = async (req, res) => {
  try {
    const { product_id } = req.params;

    const product = await Product.findById(product_id);
    if (!product) {
      return res.status(404).json({ detail: 'Product not found' });
    }

    res.json({
      id: product._id,
      name: product.name,
      price: product.price,
      discount: product.discount,
      final_price: product.finalPrice,
      discripction: product.description, // Keep original typo for compatibility
      status: product.status,
      image: product.image?.url || null,
      created: product.createdAt,
      updated_at: product.updatedAt
    });
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

// Create product (admin only)
const createProduct = async (req, res) => {
  try {
    const { name, price, discount = 0, final_price, discripction, status = 'active' } = req.body;

    // Calculate final price if not provided
    const calculatedFinalPrice = final_price || (price - (price * discount / 100));

    const productData = {
      name,
      price: parseFloat(price),
      discount: parseFloat(discount),
      finalPrice: calculatedFinalPrice,
      description: discripction, // Map from discripction to description
      status
    };

    // Add image data if uploaded
    if (req.file) {
      productData.image = {
        url: req.file.path,
        publicId: req.file.filename
      };
    }

    const product = new Product(productData);
    await product.save();

    res.status(201).json({
      id: product._id,
      name: product.name,
      price: product.price,
      discount: product.discount,
      final_price: product.finalPrice,
      discripction: product.description,
      status: product.status,
      image: product.image?.url || null,
      created: product.createdAt,
      updated_at: product.updatedAt
    });
  } catch (error) {
    console.error('Create product error:', error);
    
    // Delete uploaded image if product creation fails
    if (req.file) {
      try {
        await cloudinary.uploader.destroy(req.file.filename);
      } catch (deleteError) {
        console.error('Error deleting image:', deleteError);
      }
    }
    
    res.status(500).json({ detail: 'Server error' });
  }
};

// Update product (admin only)
const updateProduct = async (req, res) => {
  try {
    const { product_id } = req.params;
    const { name, price, discount = 0, final_price, discripction, status = 'active' } = req.body;

    const product = await Product.findById(product_id);
    if (!product) {
      return res.status(404).json({ detail: 'Product not found' });
    }

    // Calculate final price if not provided
    const calculatedFinalPrice = final_price || (price - (price * discount / 100));

    const updateData = {
      name,
      price: parseFloat(price),
      discount: parseFloat(discount),
      finalPrice: calculatedFinalPrice,
      description: discripction,
      status
    };

    // Handle image update
    if (req.file) {
      // Delete old image if exists
      if (product.image && product.image.publicId) {
        try {
          await cloudinary.uploader.destroy(product.image.publicId);
        } catch (deleteError) {
          console.error('Error deleting old image:', deleteError);
        }
      }

      updateData.image = {
        url: req.file.path,
        publicId: req.file.filename
      };
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      product_id,
      updateData,
      { new: true, runValidators: true }
    );

    res.json({
      id: updatedProduct._id,
      name: updatedProduct.name,
      price: updatedProduct.price,
      discount: updatedProduct.discount,
      final_price: updatedProduct.finalPrice,
      discripction: updatedProduct.description,
      status: updatedProduct.status,
      image: updatedProduct.image?.url || null,
      created: updatedProduct.createdAt,
      updated_at: updatedProduct.updatedAt
    });
  } catch (error) {
    console.error('Update product error:', error);
    
    // Delete uploaded image if update fails
    if (req.file) {
      try {
        await cloudinary.uploader.destroy(req.file.filename);
      } catch (deleteError) {
        console.error('Error deleting image:', deleteError);
      }
    }
    
    res.status(500).json({ detail: 'Server error' });
  }
};

// Delete product (admin only)
const deleteProduct = async (req, res) => {
  try {
    const { product_id } = req.params;

    const product = await Product.findById(product_id);
    if (!product) {
      return res.status(404).json({ detail: 'Product not found' });
    }

    // Delete image from Cloudinary if exists
    if (product.image && product.image.publicId) {
      try {
        await cloudinary.uploader.destroy(product.image.publicId);
      } catch (deleteError) {
        console.error('Error deleting image:', deleteError);
      }
    }

    await Product.findByIdAndDelete(product_id);

    res.json({ detail: 'Product deleted successfully' });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ detail: 'Server error' });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};