  const User = require("../models/usermodel");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/generatetoken");
const crypto = require("crypto");
const { sendPasswordResetEmail } = require("../services/mail");

// REGISTER
const registerUser = async (req, res) => {
  try {

    const { fullname, email, password } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const role =
      process.env.ADMIN_REGISTER_SECRET &&
      req.body.adminRegisterSecret === process.env.ADMIN_REGISTER_SECRET
        ? "admin"
        : "user";

    const user = await User.create({
      fullname,
      email,
      password: hashedPassword,
      role,
    });

    res.status(201).json({
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });

  } catch (error) {

    console.error("REGISTER ERROR:", error); 

    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};


// LOGIN
const loginUser = async (req, res) => {
  try {

    const { email, password, rememberMe = false } = req.body;

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      role: user.role,
      token: generateToken(user._id, rememberMe),
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// FORGOT PASSWORD (request reset link)
const forgotPassword = async (req, res) => {
  try {
    const email = String(req.body?.email || "").trim().toLowerCase();

    // Always return success to prevent user enumeration
    if (!email) {
      return res.json({ success: true, message: "If the email exists, a reset link has been sent." });
    }

    const user = await User.findOne({ email }).select("+resetPasswordTokenHash +resetPasswordExpiresAt");
    if (!user) {
      return res.json({ success: true, message: "If the email exists, a reset link has been sent." });
    }

    const token = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

    user.resetPasswordTokenHash = tokenHash;
    user.resetPasswordExpiresAt = new Date(Date.now() + 60 * 60 * 1000);
    await user.save();

    await sendPasswordResetEmail({
      to: user.email,
      fullname: user.fullname,
      token,
    });

    return res.json({ success: true, message: "If the email exists, a reset link has been sent." });
  } catch (error) {
    console.error("FORGOT PASSWORD ERROR:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// RESET PASSWORD (consume token)
const resetPassword = async (req, res) => {
  try {
    const token = String(req.body?.token || "").trim();
    const newPassword = String(req.body?.password || "");

    if (!token) {
      return res.status(400).json({ success: false, message: "Reset token is required" });
    }
    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({ success: false, message: "Password must be at least 6 characters" });
    }

    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

    const user = await User.findOne({
      resetPasswordTokenHash: tokenHash,
      resetPasswordExpiresAt: { $gt: new Date() },
    }).select("+password +resetPasswordTokenHash +resetPasswordExpiresAt");

    if (!user) {
      return res.status(400).json({ success: false, message: "Invalid or expired reset token" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    user.resetPasswordTokenHash = undefined;
    user.resetPasswordExpiresAt = undefined;
    await user.save();

    return res.json({ success: true, message: "Password reset successful" });
  } catch (error) {
    console.error("RESET PASSWORD ERROR:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = {
  registerUser,
  loginUser,
  forgotPassword,
  resetPassword,
};