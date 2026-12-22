
const {
  generateAIInsights,
} = require("../services/ai-insights.service");

async function fetchAIInsights(req, res, next) {
  try {
    const userId = req.user.id;

    const insights = await generateAIInsights(userId);

    return res.status(200).json({
      success: true,
      data: insights,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  fetchAIInsights,
};
