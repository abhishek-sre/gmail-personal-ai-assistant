
const express = require("express");

const {
  fetchDashboardAnalytics,
  fetchEmailCategoryBreakdown,
  fetchEmailPriorityBreakdown,
  fetchEmailActivityByDate,
} = require("../controllers/dashboard-analytics.controller");

const { authenticateUser } = require("../middleware/auth.middleware");

const router = express.Router();

// Protect all dashboard analytics routes
router.use(authenticateUser);

router.get("/", fetchDashboardAnalytics);
router.get("/categories", fetchEmailCategoryBreakdown);
router.get("/priorities", fetchEmailPriorityBreakdown);
router.get("/activity-by-date", fetchEmailActivityByDate);

module.exports = router;
