const express = require("express");
const router = express.Router();
const { optionalAuth } = require("../middleware/authMiddleware");
const { getStoreProducts, getProductById } = require("../controllers/productcontroller");

router.get("/", getStoreProducts);
router.get("/:id", optionalAuth, getProductById);

module.exports = router;