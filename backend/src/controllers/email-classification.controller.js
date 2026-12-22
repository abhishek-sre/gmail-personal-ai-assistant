
const { getLatestEmails } = require("../services/gmail.service");

const {
  classifyEmail,
} = require("../services/email-classification.service");

const {
  saveEmailClassification,
  getSavedClassifications,
  getClassifiedEmailIds,
} = require("../services/email-classification-db.service");


async function classifyLatestEmail(req, res, next) {
  try {
    const userId = req.user.id;

    // Fetch emails from authenticated user's Gmail account
    const emails = await getLatestEmails(userId, 5);

    if (!emails.length) {
      return res.status(404).json({
        success: false,
        message: "No emails found",
      });
    }

    const emailIds = emails.map((email) => email.id);

    // Fetch already classified email IDs for this user
    const classifiedIds = await getClassifiedEmailIds(
      userId,
      emailIds
    );

    const classifiedIdSet = new Set(classifiedIds);

    const newEmails = emails.filter(
      (email) => !classifiedIdSet.has(email.id)
    );

    if (newEmails.length === 0) {
      return res.status(200).json({
        success: true,
        message: "All latest emails are already classified",
        count: 0,
        data: [],
      });
    }

    const results = [];

    for (const email of newEmails) {
      const classification = await classifyEmail(email);

      await saveEmailClassification(
        userId,
        email.id,
        classification
      );

      results.push({
        email: {
          id: email.id,
          sender: email.sender,
          subject: email.subject,
        },
        classification,
      });
    }

    return res.json({
      success: true,
      count: results.length,
      data: results,
    });
  } catch (error) {
    console.error("EMAIL CLASSIFICATION ERROR:", error.message);
    console.error("ERROR DETAILS:", error.stack);
    next(error);
  }
}


async function getClassifications(req, res, next) {
  try {
    const data = await getSavedClassifications(req.user.id);

    return res.json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    next(error);
  }
}


module.exports = {
  classifyLatestEmail,
  getClassifications,
};
