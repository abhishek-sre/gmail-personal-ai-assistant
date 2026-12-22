require("dotenv").config();

const { randomUUID } = require("crypto");

const {
  addMessage,
  getChatHistory,
} = require("../services/persistent-chat-history.service");

async function testPersistentChatHistory() {
  const userId = "user_1";
  const sessionId = randomUUID();

  console.log("Session ID:", sessionId);

  // Save user message
  await addMessage(userId, sessionId, {
    role: "user",
    content: "My interview is on Monday.",
  });

  // Save assistant message
  await addMessage(userId, sessionId, {
    role: "assistant",
    content: "Okay, I can help you prepare.",
  });

  // Fetch history from PostgreSQL
  const history = await getChatHistory(userId, sessionId);

  console.log("\nRetrieved Chat History:");
  console.dir(history, { depth: null });
}

testPersistentChatHistory()
  .catch(console.error);