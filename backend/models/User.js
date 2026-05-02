const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    clerkUserId: { type: String, required: true, unique: true },
    name: String,
    email: String,
    role: { type: String, default: "user" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", userSchema);
