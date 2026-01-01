const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader =
    req.headers.authorization || req.headers.Authorization;

  if (!authHeader) {
    console.log("❌ NO AUTH HEADER");
    return res.status(401).json({ error: "No token provided" });
  }

  // Expect: Bearer <token>
  const parts = authHeader.split(" ");

  if (parts.length !== 2 || parts[0] !== "Bearer") {
    console.log("❌ MALFORMED AUTH HEADER:", authHeader);
    return res.status(401).json({ error: "Token malformed" });
  }

  const token = parts[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    console.log("✅ AUTH OK, USER:", req.userId);
    next();
  } catch (err) {
    console.log("❌ INVALID TOKEN");
    return res.status(401).json({ error: "Invalid token" });
  }
};
