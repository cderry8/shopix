const express = require("express");
const router = express.Router();
const { protect, requireAdmin } = require("../middleware/authMiddleware");
const {
  createProduct,
  getAllProductsAdmin,
  updateProduct,
  deleteProduct,
  lookupTvcmallProduct,
} = require("../controllers/productcontroller");

router.use(protect, requireAdmin);

router.get("/tvcmall/detail", lookupTvcmallProduct);
router.get("/", getAllProductsAdmin);
router.post("/", createProduct);
router.patch("/:id", updateProduct);
router.delete("/:id", deleteProduct);

module.exports = router;
