const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/usermodel');

const apiBaseUrl = (process.env.API_BASE_URL || "").replace(/\/$/, "");
const googleCallbackURL =
  process.env.GOOGLE_CALLBACK_URL ||
  (apiBaseUrl ? `${apiBaseUrl}/auth/google/callback` : "/shopix/auth/google/callback");

// Only configure Google Strategy if credentials are provided
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: googleCallbackURL
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      let user = await User.findOne({ email: profile.emails[0].value });
      
      if (user) {
        return done(null, user);
      } else {
        // Create new user
        const newUser = await User.create({
          fullname: profile.displayName,
          email: profile.emails[0].value,
          password: '', // No password for OAuth users
          role: 'user',
          googleId: profile.id
        });
        return done(null, newUser);
      }
    } catch (error) {
      return done(error, null);
    }
  }));
}

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

module.exports = passport;
