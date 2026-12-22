const {
  getChatHistory,
  addMessage,
} = require("../services/chat-history.service");

const { randomUUID } = require("crypto");

async function sendMessage(userId, sessionId, content) {
  const history = getChatHistory(userId, sessionId);

  addMessage(userId, sessionId, {
    role: "user",
    content,
  });

  const trimmedHistory = trimMessages(history, 10);

  console.log("\nHistory before trimming:", history.length);
  console.log("History sent to Agent:", trimmedHistory.length);

  const result = await agent.invoke({
    messages: trimmedHistory,
  });

  const aiResponse = result.messages.at(-1);

  addMessage(userId, sessionId, {
    role: "assistant",
    content: aiResponse.content,
  });

  console.log("\nUser:", content);
  console.log("AI:", aiResponse.content);
}