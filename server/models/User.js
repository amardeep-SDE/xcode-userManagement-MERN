const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
    },
    password: {
      type: String,
      // password is required only if not a Google user
      required: function () {
        return !this.isGoogleUser;
      },
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    isVerified: {
      type: Boolean,
      default: function () {
        return this.isGoogleUser ? true : false;
      },
    },
    isGoogleUser: {
      type: Boolean,
      default: false,
    },
    profileImage: {
      type: String,
    },
    refreshToken: {
      type: String,
    },
    resetToken: String,
    resetTokenExpiry: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
