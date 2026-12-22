require("dotenv").config();
const { ChatPromptTemplate } = require("@langchain/core/prompts");
const { StringOutputParser } = require("@langchain/core/output_parsers");
const { RunnableParallel } = require("@langchain/core/runnables");
const chatModel = require("../config/llm");
const {
  RunnableBranch,
  RunnableLambda,
} = require("@langchain/core/runnables");
const { z } = require("zod");


const emailSchema = z.object({
  summary: z.string(),
  priority: z.enum(["high", "medium", "low"]),
  intent: z.enum([
    "interview",
    "meeting",
    "project_update",
    "other",
  ]),
});

const testEmail = {
  summary: "Jane wants to schedule a meeting.",
  priority: "urgent",
  intent: "meeting",
};


async function testStreaming() {
  const stream = await chatModel.stream(
    "Explain Agentic AI in simple words."
  );

  for await (const chunk of stream) {
    process.stdout.write(chunk.content);
  }

  console.log("\nStreaming completed.");
}

testStreaming().catch(console.error);

