
require("dotenv").config();

const { RunnableParallel,RunnableLambda } = require("@langchain/core/runnables");
const { ChatPromptTemplate } = require("@langchain/core/prompts");
const { StringOutputParser } = require("@langchain/core/output_parsers");

const {withErrorHandling} = require("../helper/RunnableLambdaErrorHandling.helper")
const chatModel = require("../config/llm");

const summaryPrompt = ChatPromptTemplate.fromTemplate(
  "Summarize this email in one sentence:\n{email}"
);

const priorityPrompt = ChatPromptTemplate.fromTemplate(
  "Classify this email priority as HIGH, MEDIUM, or LOW. Return only the priority:\n{email}"
);

const failingChain = RunnableLambda.from(async () => {
  throw new Error("Priority classification failed");
});

const intentPrompt = ChatPromptTemplate.fromTemplate(
  `Classify the email intent as one of:
  interview, meeting, project_update, other.

  Return only the intent.

  Email:
  {email}`
);

const intentChain = intentPrompt
  .pipe(chatModel)
  .pipe(new StringOutputParser());

const summaryChain = summaryPrompt
  .pipe(chatModel)
  .pipe(new StringOutputParser());

const priorityChain = priorityPrompt
  .pipe(chatModel)
  .pipe(new StringOutputParser());

const parallelChain = new RunnableParallel({
  steps: {
    summary: withErrorHandling(summaryChain, "Summary unavailable"),
    priority: withErrorHandling(failingChain, "Priority unavailable"),
    intent: withErrorHandling(intentChain, "Intent unavailable"),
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
