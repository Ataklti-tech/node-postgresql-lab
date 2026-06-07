const express = require("express");
const { signup, login } = require("../controller/authController");
const { apiLimiter, authLimiter } = require("../middleware/rateLimiter");
const { protect, restrictTo } = require("../middleware/authMiddleware");
const router = express.Router();

router.route("/signup").post(apiLimiter, authLimiter, signup);

router.route("/login").post(apiLimiter, authLimiter, restrictTo("1"), login);

module.exports = router;
