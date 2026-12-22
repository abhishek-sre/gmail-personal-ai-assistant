
require("dotenv").config();

const chatModel = require("../config/llm");

async function testTokenCount() {
  const messages = [
    {
      role: "user",
      content: "My interview is on Monday.",
    },
    {
      role: "assistant",
      content: "Good luck! How can I help you prepare?",
    },
    {
      role: "user",
      content: "Help me prepare for React and Node.js.",
    },
  ];

  const tokenCount = await chatModel.getNumTokens(
    messages.map((message) => message.content).join("\n")
  );

  console.log("Total Messages:", messages.length);
  console.log("Total Tokens:", tokenCount);
}

testTokenCount().catch(console.error);
