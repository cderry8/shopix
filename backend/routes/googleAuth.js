const express = require('express');
const passport = require('../config/passport');
const router = express.Router();
const generateToken = require('../utils/generatetoken');

// Google OAuth routes
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/google/callback', 
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req, res) => {
    // Generate JWT token
    const token = generateToken(req.user._id);
    
    // Redirect to frontend with token
    res.redirect(`${process.env.CLIENT_ORIGIN}/auth/callback?token=${token}&user=${encodeURIComponent(JSON.stringify({
      _id: req.user._id,
      fullname: req.user.fullname,
      email: req.user.email,
      role: req.user.role
    }))}`);
  }
);

module.exports = router;
