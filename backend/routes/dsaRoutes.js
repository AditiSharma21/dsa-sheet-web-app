const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const User = require("../models/User");
const data = require("../data/dsaSheet.json");

/**
 * 🔹 GET DSA SHEET (FREE vs PREMIUM)
 * URL: GET /api/dsa
 */
router.get("/", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // 🔒 Free users → limited content
    if (!user.isPremium) {
      return res.json({
        premium: false,
        data: data.slice(0, 1), // first topic only
      });
    }

    // 🔓 Premium users → full sheet
    res.json({
      premium: true,
      data,
    });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * 🔹 SAVE / UPDATE PROGRESS
 * URL: POST /api/dsa/progress
 */
router.post("/progress", auth, async (req, res) => {
  try {
    const { questionId, status } = req.body;

    if (!questionId || !status) {
      return res.status(400).json({
        error: "questionId and status required",
      });
    }

    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const existing = user.progress.find(
      (p) => p.questionId === questionId
    );

    if (existing) {
      existing.status = status;
    } else {
      user.progress.push({ questionId, status });
    }

    await user.save();

    res.json({
      message: "Progress updated successfully",
      progress: user.progress,
    });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * 🔹 GET MY PROGRESS
 * URL: GET /api/dsa/my-progress
 */
router.get("/my-progress", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("progress");

    if (!user) return res.status(404).json({ error: "User not found" });

    res.json(user.progress);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
