const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,

  email: {
    type: String,
    unique: true,
  },

  password: String,

  // 🔒 Premium access flag
  isPremium: {
    type: Boolean,
    default: false,
  },

  // 📊 DSA progress
  progress: [
    {
      questionId: String,
      status: String, // done / revisit
    },
  ],
});

module.exports = mongoose.model("User", userSchema);
