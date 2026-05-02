const Wishlist = require("../models/wishlistmodel.js");
const Product = require("../models/productmodel.js");

// Add product to wishlist
const addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.user.id;

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    // Check if already in wishlist
    const existingItem = await Wishlist.findOne({ user: userId, product: productId });
    if (existingItem) {
      return res.status(400).json({
        success: false,
        message: "Product already in wishlist"
      });
    }

    // Add to wishlist
    const wishlistItem = await Wishlist.create({
      user: userId,
      product: productId
    });

    // Populate product details
    await wishlistItem.populate('product');

    res.status(201).json({
      success: true,
      message: "Product added to wishlist",
      data: wishlistItem
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Product already in wishlist"
      });
    }
    res.status(500).json({
      success: false,
      message: "Error adding to wishlist",
      error: error.message
    });
  }
};

// Remove product from wishlist
const removeFromWishlist = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user.id;

    const result = await Wishlist.findOneAndDelete({ 
      user: userId, 
      product: productId 
    });

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Product not found in wishlist"
      });
    }

    res.status(200).json({
      success: true,
      message: "Product removed from wishlist"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error removing from wishlist",
      error: error.message
    });
  }
};

// Get user's wishlist
const getWishlist = async (req, res) => {
  try {
    const userId = req.user.id;

    const wishlist = await Wishlist.find({ user: userId })
      .populate('product')
      .sort({ addedAt: -1 });

    res.status(200).json({
      success: true,
      message: "Wishlist fetched successfully",
      data: wishlist
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching wishlist",
      error: error.message
    });
  }
};

// Check if product is in user's wishlist
const checkWishlistStatus = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user.id;

    const wishlistItem = await Wishlist.findOne({ 
      user: userId, 
      product: productId 
    });

    res.status(200).json({
      success: true,
      data: {
        isInWishlist: !!wishlistItem
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error checking wishlist status",
      error: error.message
    });
  }
};

module.exports = {
  addToWishlist,
  removeFromWishlist,
  getWishlist,
  checkWishlistStatus
};
