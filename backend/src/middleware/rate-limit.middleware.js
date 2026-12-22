
const rateLimit = require("express-rate-limit");

const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 60,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
  standardHeaders: "draft-7",
  legacyHeaders: false,
});

module.exports = apiLimiter;


// Code samjho:
// - windowMs: Rate limit ka time window.
// - limit: Is window mein maximum requests.
// - message: Limit exceed hone par response.
// - standardHeaders: Rate-limit information response headers mein bhejta hai.
// - legacyHeaders: false: Purane X-RateLimit-* headers disable karta hai.