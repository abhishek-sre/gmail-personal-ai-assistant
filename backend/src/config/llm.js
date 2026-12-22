
const { ChatGroq } = require("@langchain/groq");

const chatModel = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "openai/gpt-oss-120b",
  temperature: 0.2,
  maxTokens: 500,
});

module.exports = chatModel;