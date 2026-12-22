
const {
  generateEmailSummary,
} = require("../services/email-summary.service");

async function summarizeEmail(req, res, next) {
  try {
    const email = req.body;

    if (!email || (!email.body && !email.snippet)) {
      return res.status(400).json({
        success: false,
        message: "Email body or snippet is required",
      });
    }

    const summary = await generateEmailSummary(email);

    return res.status(200).json({
      success: true,
      data: summary,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  summarizeEmail,
};
