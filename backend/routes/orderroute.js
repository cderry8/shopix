const express = require("express");
const router = express.Router();
const { protect, requireAdmin } = require("../middleware/authMiddleware");
const {
  createOrder,
  trackOrder,
  getCheckoutTotals,
  listMyOrders,
  listOrdersAdmin,
  updateOrderAdmin,
  getDashboardStats,
} = require("../controllers/ordercontroller");

router.get("/checkout-totals", getCheckoutTotals);
router.post("/", createOrder);
router.post("/track", trackOrder);
router.get("/mine", protect, listMyOrders);

router.get("/admin/all", protect, requireAdmin, listOrdersAdmin);
router.patch("/admin/:id", protect, requireAdmin, updateOrderAdmin);
router.get("/admin/stats", protect, requireAdmin, getDashboardStats);

module.exports = router;
