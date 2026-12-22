require("dotenv").config();

const { randomUUID } = require("crypto");

const emailAgent = require("../agents/email.agent");

const {
  getChatHistory,
  addMessage,
} = require("../services/persistent-chat-history.service");



const {
  trimMessagesByTokens,
} = require("../services/token-trimmer.service");



async function sendMessage(userId, sessionId, content) {

  
  // 1. Fetch history from PostgreSQL
  const history = await getChatHistory(userId, sessionId);

  // 2. Save user message in PostgreSQL
  await addMessage(userId, sessionId, {
    role: "user",
    content,
  });

  // 3. Add current message to history for Agent
  history.push({
    role: "user",
    content,
  });

  // 4. Trim history
  const trimResult = await trimMessagesByTokens(history, 1000);

  const trimmedHistory = trimResult.messages;

  console.log("\nHistory before trimming:", history.length);
  console.log("History sent to Agent:", trimmedHistory.length);
  console.log("Tokens sent to Agent:", trimResult.totalTokens);

  // 5. Invoke LangChain Agent
  const result = await emailAgent.invoke({
    messages: trimmedHistory,
  });

  const aiResponse = result.messages.at(-1);

  // 6. Save AI response in PostgreSQL
  await addMessage(userId, sessionId, {
    role: "assistant",
    content: aiResponse.content,
  });

  console.log("\nUser:", content);
  console.log("AI:", aiResponse.content);
}


async function testAgent() {
  const userId = "user_1";

  // Generate two different sessions
  const sessionId1 = randomUUID();
  await sendMessage(
  userId,
  sessionId1,
  "My interview is on Monday."
);

await sendMessage(
  userId,
  sessionId1,
  "Can you help me prepare for it?"
);


  // Verify separate histories
  console.log("\n========== HISTORY CHECK ==========");

  console.log("\nSession 1 History:");

  const history1 = await getChatHistory(userId, sessionId1);
  console.dir(history1, { depth: null });


}

testAgent();