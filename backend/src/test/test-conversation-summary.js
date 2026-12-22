
require("dotenv").config();

const {
  summarizeConversation,
} = require("../services/conversation-summary.service");

const {
  saveSummary,
  getSummary,
} = require("../services/conversation-memory.service");

const messages = [
  {
    role: "user",
    content: "I have 10 years of IT experience.",
  },
  {
    role: "assistant",
    content: "That's great!",
  },
  {
    role: "user",
    content: "I prefer Senior React Developer roles.",
  },
  {
    role: "assistant",
    content: "Understood.",
  },
  {
    role: "user",
    content: "I am currently learning TypeScript.",
  },
];

async function testSummary() {
  try {
      const summary = await summarizeConversation(messages);

      // Save summaries for two different users
      saveSummary("user_1", "User 1 prefers Senior React Developer roles.");

      saveSummary("user_2", "User 2 prefers Node.js Developer roles.");

      // Retrieve individual summaries
      console.log("\nUser 1 Summary:");
      console.log(getSummary("user_1"));

      console.log("\nUser 2 Summary:");
      console.log(getSummary("user_2"));

   
  } catch (error) {
    console.error("Summary Error:", error.message);
  }
}

testSummary();
