const conversationSummaries = new Map();

function saveSummary(userId, summary) {
  conversationSummaries.set(userId, summary);
}

function getSummary(userId) {
  return conversationSummaries.get(userId) || null;
}

module.exports = {
  saveSummary,
  getSummary,
};