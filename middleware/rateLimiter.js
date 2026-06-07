const rateLimit = require("express-rate-limit");

exports.apiLimiter = rateLimit({
  windowMs: 30 * 60 * 1000,
  max: 100,
  message: {
    status: "error",
    message:
      "Too many requests from this IP, please try again after 30 minutes",
    retryAfter: "30 minutes",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

exports.authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: {
    status: "error",
    message: "Too many authentication attempts from this IP",
    retryAfter: "15 minutes",
  },
  standardHeaders: true,
  legacyHeaders: false,
});
