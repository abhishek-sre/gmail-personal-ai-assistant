
const express = require("express");

const {
  fetchLatestEmails,
  fetchUnreadCount,
} = require("../controllers/gmail.controller");

const {
  authenticateUser,
} = require("../middleware/auth.middleware");

const router = express.Router();

// All Gmail endpoints require application login
router.get("/latest", authenticateUser, fetchLatestEmails);
router.get("/unread-count", authenticateUser, fetchUnreadCount);

module.exports = router;
