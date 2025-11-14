const jwt = require("jsonwebtoken");
require("dotenv").config();

// ALWAYS load from env
const secretKey = process.env.JWT_SECRET || "JWT_SECRET";

module.exports = function (req, res, next) {
  const token = req.header("x-auth-token");

  if (!token) {
    return res.status(401).json({
      message: "Access denied. No authentication token provided.",
      code: "NO_TOKEN"
    });
  }

  try {
    const payload = jwt.verify(token, secretKey);

    // Attach to req for downstream controllers
    req.user = payload;

    return next();
  } catch (err) {
    return res.status(401).json({
      message: "Invalid or expired token",
      code: "BAD_TOKEN"
    });
  }
};
