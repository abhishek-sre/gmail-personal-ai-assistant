
const express = require("express");

const {
  summarizeEmail,
} = require("../controllers/email-summary.controller");

const {
  authenticateUser,
} = require("../middleware/auth.middleware");

const router = express.Router();

router.use(authenticateUser);

router.post("/", summarizeEmail);

module.exports = router;
