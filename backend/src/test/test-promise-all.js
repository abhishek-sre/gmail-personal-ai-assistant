
require("dotenv").config();

const { RunnableParallel } = require("@langchain/core/runnables");
const { ChatPromptTemplate } = require("@langchain/core/prompts");
const { StringOutputParser } = require("@langchain/core/output_parsers");

const chatModel = require("../config/llm");

const summaryPrompt = ChatPromptTemplate.fromTemplate(
  "Summarize this email in one sentence:\n{email}"
);

const priorityPrompt = ChatPromptTemplate.fromTemplate(
  "Classify this email priority as HIGH, MEDIUM, or LOW. Return only the priority:\n{email}"
);

const summaryChain = summaryPrompt
  .pipe(chatModel)
  .pipe(new StringOutputParser());

const priorityChain = priorityPrompt
  .pipe(chatModel)
  .pipe(new StringOutputParser());

const parallelChain = new RunnableParallel({
  steps: {
    summary: summaryChain,
    priority: priorityChain,
  },
});

async function testParallel() {
  const result = await parallelChain.invoke({
    email: "Hi, your interview is scheduled for Monday. Please confirm your availability.",
  });

  console.log("Parallel Result:");
  console.log(result);
}

testParallel().catch(console.error);
