
const express = require("express");

const {
  googleAuth,
  getGoogleConnectionStatus,
  disconnectGoogleAccount,
} = require("../controllers/google-auth.controller");

const {
  googleAuthCallback,
} = require("../controllers/google-auth-callback.controller");

const {
  authenticateUser,
} = require("../middleware/auth.middleware");

const router = express.Router();

// Start Google OAuth
router.get("/google", authenticateUser, googleAuth);

// Check Gmail connection status
router.get(
  "/google/status",
  authenticateUser,
  getGoogleConnectionStatus
);

// Disconnect Gmail account
router.delete(
  "/google/disconnect",
  authenticateUser,
  disconnectGoogleAccount
);

// Google OAuth callback
router.get("/google/callback", googleAuthCallback);

module.exports = router;
