const conversations = new Map();

function getChatHistory(userId, sessionId) {
  const conversationKey = `${userId}:${sessionId}`;

  if (!conversations.has(conversationKey)) {
    conversations.set(conversationKey, []);
  }

  return conversations.get(conversationKey);
}

function addMessage(userId, sessionId, message) {
  const history = getChatHistory(userId, sessionId);
  history.push(message);
}

module.exports = {
  getChatHistory,
  addMessage,
};