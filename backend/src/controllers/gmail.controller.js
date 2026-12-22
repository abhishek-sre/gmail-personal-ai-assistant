
const {
  getLatestEmails,
  getUnreadEmailCount,
} = require("../services/gmail.service");

async function fetchLatestEmails(req, res, next) {
  try {
    const limit = Number(req.query.limit) || 5;

    const emails = await getLatestEmails(
      req.user.id,
      limit
    );

    return res.json({
      success: true,
      count: emails.length,
      data: emails,
    });
  } catch (error) {
    console.error("FETCH LATEST EMAILS ERROR:", error.message);
    next(error);
  }
}

async function fetchUnreadCount(req, res, next) {
  try {
    const result = await getUnreadEmailCount(req.user.id);

    return res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("FETCH UNREAD COUNT ERROR:", error.message);
    next(error);
  }
}

module.exports = {
  fetchLatestEmails,
  fetchUnreadCount,
};
