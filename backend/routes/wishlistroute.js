const express = require('express');
const router = express.Router();
const { protect } = require("../middlewares/authmiddleware");
const { 
  addToWishlist, 
  removeFromWishlist, 
  getWishlist, 
  checkWishlistStatus 
} = require("../controllers/wishlistcontroller");

// Apply auth middleware to all wishlist routes
router.use(protect);

router.post("/", addToWishlist);
router.delete("/:productId", removeFromWishlist);
router.get("/", getWishlist);
router.get("/check/:productId", checkWishlistStatus);

module.exports = router;
