
require("dotenv").config();

const chatModel = require("../config/llm");

async function testTokenUsage() {
  const response = await chatModel.invoke(
    "Explain Agentic AI in 3 simple sentences."
  );

  console.log("AI Response:\n", response.content);

  console.log("\nToken Usage:");

  console.dir(
    response.usage_metadata,
    { depth: null }
  );
}

testTokenUsage().catch(console.error);
