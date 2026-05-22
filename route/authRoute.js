const express = require("express");
const { signup, login } = require("../controller/authController");
const { apiLimiter, authLimiter } = require("../middleware/rateLimiter");
const router = express.Router();

router.route("/signup").post(apiLimiter, authLimiter, signup);

router.route("/login").post(apiLimiter, authLimiter, login);

module.exports = router;
