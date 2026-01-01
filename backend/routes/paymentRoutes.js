const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const User = require("../models/User");

/**
 * 🔹 MOCK CASHFREE PAYMENT VERIFICATION
 * URL: POST /api/payment/verify
 */
router.post("/verify", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // ✅ Mark user as premium
    user.isPremium = true;
    await user.save();

    res.json({
      message: "Payment verified successfully",
      isPremium: true,
    });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
