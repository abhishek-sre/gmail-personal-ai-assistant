require("dotenv").config();

const {
  trimMessagesByTokens,
} = require("../services/token-trimmer.service");


async function testTokenTrimmer() {
  const messages = [
    {
      role: "user",
      content: "My interview is on Monday.",
    },
    {
      role: "assistant",
      content: "Good luck! I can help you prepare.",
    },
    {
      role: "user",
      content: "Help me prepare for React and Node.js.",
    },
  ];

  const result = await trimMessagesByTokens(
    messages,
    15
  );

  console.log("Original Messages:", messages.length);

  console.log(
    "Retained Messages:",
    result.messages.length
  );

  console.log("Total Tokens:", result.totalTokens);

  console.log("\nRetained Messages:");
  console.dir(result.messages, { depth: null });
}

testTokenTrimmer().catch(console.error);