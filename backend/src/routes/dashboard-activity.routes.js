
const express = require("express");

const {
  fetchRecentActivity,
} = require("../controllers/dashboard-activity.controller");

const {
  authenticateUser,
} = require("../middleware/auth.middleware");

const router = express.Router();

router.use(authenticateUser);

router.get("/", fetchRecentActivity);

module.exports = router;
