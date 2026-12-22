
require("dotenv").config();
const chatModel = require("./../config/llm");

async function testLLM() {
  try {
    const response = await chatModel.invoke(
      "Explain Agentic AI in 2 simple sentences."
    );

    console.log("\nLLM Response:\n");
    console.log(response.content);
  } catch (error) {
    console.error("LLM Error:", error.message);
  }
}

testLLM();