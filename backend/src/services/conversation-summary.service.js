
const { ChatPromptTemplate } = require("@langchain/core/prompts");
const { StringOutputParser } = require("@langchain/core/output_parsers");
const chatModel = require("../config/llm");

const summaryPrompt = ChatPromptTemplate.fromMessages([
    [
        "system",
        `You are a conversation summarization assistant.

        Summarize the conversation while preserving:
        - Important user information
        - User preferences
        - Important decisions
        - Pending tasks and commitments

        Keep the summary concise and factual.
        Never invent information.`,
    ],
    [
        "human",
        "Summarize this conversation:\n\n{conversation}",
    ],
])

async function summarizeConversation(messages) {

  const conversation = messages
    .map((message) => `${message.role}: ${message.content}`)
    .join("\n");

  const chain = summaryPrompt
    .pipe(chatModel)
    .pipe(new StringOutputParser());

  return await chain.invoke({ conversation });

}

module.exports = {
  summarizeConversation,
};