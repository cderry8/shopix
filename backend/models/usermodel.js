const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullname: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: 3,
      maxlength: 100,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please use a valid email address"],
    },

    password: {
      type: String,
      required: function() {
        return !this.googleId; // Password required only if not OAuth user
      },
      minlength: 6,
      select: false, // hides password by default
    },

    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user",
    },

    googleId: {
      type: String,
      unique: true,
      sparse: true, // allows multiple null values
    },

    resetPasswordTokenHash: {
      type: String,
      select: false,
    },

    resetPasswordExpiresAt: {
      type: Date,
      select: false,
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt
  }
);

module.exports = mongoose.model("User", userSchema);