
const {
  getDashboardAnalytics,
  getEmailCategoryBreakdown,
  getEmailPriorityBreakdown,
} = require("./dashboard-analytics.service");

const chatModel = require("../config/llm");

async function generateAIInsights(userId) {
  if (!userId) {
    throw new Error("User ID is required");
  }

  // Step 1: Fetch dashboard analytics
  const analytics = await getDashboardAnalytics(userId);

  // Step 2: Fetch category breakdown
  const categories = await getEmailCategoryBreakdown(userId);

  // Step 3: Fetch priority breakdown
  const priorities = await getEmailPriorityBreakdown(userId);

  // Step 4: Prepare analytics data for AI
  const analyticsData = {
    overview: analytics,
    categories,
    priorities,
  };

  // Step 5: Create AI prompt
  const prompt = `
    You are an intelligent Gmail analytics assistant.

    Analyze the following email analytics data.

    ${JSON.stringify(analyticsData, null, 2)}

    Generate 4-5 useful and actionable insights.

    Rules:
    1. Identify the most common email category.
    2. Identify the highest email priority.
    3. Analyze pending approvals.
    4. Highlight important email patterns.
    5. Give practical recommendations.

    Do not invent any numbers or facts.
    Use only the provided data.
    Return the response in simple professional English.
    Use bullet points.
  `;

  // Step 6: Generate insights using Groq LLM
  const response = await chatModel.invoke(prompt);

  return {
    insights: response.content,
    analytics: analyticsData,
  };
}

module.exports = {
  generateAIInsights,
};
