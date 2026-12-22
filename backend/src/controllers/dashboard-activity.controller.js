
const {
  getRecentActivity,
} = require("../services/dashboard-activity.service");

async function fetchRecentActivity(req, res, next) {
  try {
    const userId = req.user.id;

    const activities = await getRecentActivity(userId);

    return res.status(200).json({
      success: true,
      count: activities.length,
      data: activities,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { fetchRecentActivity };
