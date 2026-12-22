
require("dotenv").config();

const { BaseCallbackHandler } = require("@langchain/core/callbacks/base");
const chatModel = require("../config/llm");

class MyCallbackHandler extends BaseCallbackHandler {
  name = "my_callback";

  startTime = null;

  async handleLLMStart(llm, prompts) {
    this.startTime = Date.now();
    console.log("LLM Started!");
  }

  async handleLLMEnd(output) {
    const endTime = Date.now();

    const duration = endTime - this.startTime;

    console.log("LLM Completed!");
    console.log("Execution Time:", duration, "ms");

    console.log("Token Usage:", output.llmOutput?.tokenUsage);
  }

  async handleLLMError(error) {
    console.log("LLM Error:", error.message);
  }
}

async function testCallback() {
  const callback = new MyCallbackHandler();

  const response = await chatModel.invoke(
    "Explain Agentic AI in one sentence.",
    {
      callbacks: [callback],
    }
  );

  console.log("\nAI Response:", response.content);
}

testCallback().catch(console.error);
