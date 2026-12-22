const chatModel = require("../config/llm");

async function trimMessagesByTokens(messages, maxTokens = 1000) {
  const selectedMessages = [];
  let totalTokens = 0;

  // Start from latest message
  for (let i = messages.length - 1; i >= 0; i--) {
    const message = messages[i];

    const tokens = await chatModel.getNumTokens(
      message.content
    );

    if (totalTokens + tokens > maxTokens) {
      break;
    }

    selectedMessages.unshift(message);
    totalTokens += tokens;
  }

  return {
    messages: selectedMessages,
    totalTokens,
  };
}

module.exports = {
  trimMessagesByTokens,
};