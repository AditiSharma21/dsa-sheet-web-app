const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const User = require("../models/User");

/**
 * Chatbot API (Mocked AI Response)
 * Used for DSA & CP guidance
 */
router.post("/", auth, async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // optional: check premium
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // 🔹 MOCK AI RESPONSE (stable)
    const reply = `
Here is how you can approach this DSA problem:

1. Understand the problem statement clearly
2. Identify constraints and edge cases
3. Choose the optimal data structure
4. Write clean and efficient code
5. Analyze time & space complexity

Tip: Practice similar problems daily for mastery 🚀
`;

    res.json({
      success: true,
      user: user.email,
      reply
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Chatbot failed" });
  }
});

module.exports = router;
