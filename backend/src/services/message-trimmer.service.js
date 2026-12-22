function trimMessages(messages, maxMessages = 10) {
  return messages.slice(-maxMessages);
}

module.exports = {
  trimMessages,
};