require("dotenv").config();

const { createAgent } = require("langchain");

const {
  BaseCallbackHandler,
} = require("@langchain/core/callbacks/base");

const chatModel = require("../config/llm");

const {
  getLatestEmails,
  getUnreadEmailCount,
} = require("../tools/email.tools");

class AgentCallbackHandler extends BaseCallbackHandler {
  name = "agent_callback";

  async handleLLMStart() {
    console.log("LLM Started");
  }

  async handleLLMEnd() {
    console.log("LLM Completed");
  }

  async handleToolStart(serialized, input) {
    console.log("Tool Started:", serialized.id);
    console.log("Tool Input:", input);
  }

  async handleToolEnd(output) {
    console.log("Tool Completed:", output);
  }

  async handleChainStart() {
    console.log("Chain Started");
  }

  async handleChainEnd() {
    console.log("Chain Completed");
  }
}

const agent = createAgent({
  model: chatModel,
  tools: [
    getLatestEmails,
    getUnreadEmailCount,
  ],
});

async function testAgentCallback() {
  const callback = new AgentCallbackHandler();

  const result = await agent.invoke(
    {
      messages: [
        {
          role: "user",
          content: "Show me my latest 2 emails.",
        },
      ],
    },
    {
      callbacks: [callback],
    }
  );

  console.log("\nFinal Agent Response:");
  console.log(result.messages.at(-1).content);
}

testAgentCallback().catch(console.error);