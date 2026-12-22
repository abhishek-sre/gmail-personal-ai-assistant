
const express = require("express");

const {
  googleAuth,
} = require("../controllers/google-auth.controller");

const {
  googleAuthCallback,
} = require("../controllers/google-auth-callback.controller");

const {
  authenticateUser,
} = require("../middleware/auth.middleware");

const router = express.Router();

// Application login required
router.get("/google", authenticateUser, googleAuth);

// Google redirects here after authorization
router.get("/google/callback", googleAuthCallback);

module.exports = router;
