
const {
  getDashboardAnalytics,
  getEmailCategoryBreakdown,
  getEmailPriorityBreakdown,
  getEmailActivityByDate,
} = require("../services/dashboard-analytics.service");

async function fetchDashboardAnalytics(req, res, next) {
  try {
    const analytics = await getDashboardAnalytics(req.user.id);

    return res.status(200).json({
      success: true,
      data: analytics,
    });
  } catch (error) {
    next(error);
  }
}

async function fetchEmailCategoryBreakdown(req, res, next) {
  try {
    const categories = await getEmailCategoryBreakdown(req.user.id);

    return res.status(200).json({
      success: true,
      count: categories.length,
      data: categories,
    });
  } catch (error) {
    next(error);
  }
}

async function fetchEmailPriorityBreakdown(req, res, next) {
  try {
    const priorities = await getEmailPriorityBreakdown(req.user.id);

    return res.status(200).json({
      success: true,
      count: priorities.length,
      data: priorities,
    });
  } catch (error) {
    next(error);
  }
}

async function fetchEmailActivityByDate(req, res, next) {
  try {
    const activities = await getEmailActivityByDate(req.user.id);

    return res.status(200).json({
      success: true,
      count: activities.length,
      data: activities,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  fetchDashboardAnalytics,
  fetchEmailCategoryBreakdown,
  fetchEmailPriorityBreakdown,
  fetchEmailActivityByDate,
};
