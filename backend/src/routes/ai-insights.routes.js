
const express = require("express");

const {
  fetchAIInsights,
} = require("../controllers/ai-insights.controller");

const {
  authenticateUser,
} = require("../middleware/auth.middleware");

const router = express.Router();

router.use(authenticateUser);

router.get("/", fetchAIInsights);

module.exports = router;
