const express = require("express");
const router = express.Router();

const { getAllUsers } = require("../controllers/usercontroller");
const { protect } = require("../middlewares/authmiddleware");

router.get("/users", protect, getAllUsers);

module.exports = router;
