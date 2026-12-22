
require("dotenv").config();

const { createAgent } = require("langchain");

const chatModel = require("../config/llm");

const {
  getLatestEmails,
  getUnreadEmailCount,
} = require("../tools/email.tools");

// Create LangChain Agent
const agent = createAgent({
  model: chatModel,
  tools: [
    getLatestEmails,
    getUnreadEmailCount,
  ],
});



async function testAgent() {
  try {
    const result = await agent.invoke({
      messages: [
        {
          role: "user",
          content:
            "Show me my latest 2 emails and tell me how many unread emails I have.",
        },
      ],
    });

    console.log("\nComplete Agent Messages:\n");

    console.log("\nAgent Execution Flow:\n");

result.messages.forEach((message, index) => {
  console.log({
    step: index + 1,
    type: message.constructor.name,
    content: message.content,
    toolCalls: message.tool_calls?.map((tool) => tool.name) || [],
  });
});
  } catch (error) {
    console.error("Agent Error:", error.message);
  }
}

testAgent();
