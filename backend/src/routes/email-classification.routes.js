
const express = require("express");

const {
  classifyLatestEmail,
  getClassifications,
} = require("../controllers/email-classification.controller");

const { authenticateUser } = require("../middleware/auth.middleware");

const router = express.Router();

// Protect all classification routes
router.use(authenticateUser);

router.post("/latest", classifyLatestEmail);
router.get("/", getClassifications);

module.exports = router;
