
const { RunnableLambda } = require("@langchain/core/runnables");

let attempts = 0;

const testRunnable = RunnableLambda.from(async (input) => {
  attempts++;

  console.log(`Attempt: ${attempts}`);

  if (attempts < 3) {
    throw new Error("Temporary API failure");
  }

  return `Success! Received: ${input}`;
});

const retryRunnable = testRunnable.withRetry({
  stopAfterAttempt: 3,
});

async function testRetry() {
  try {
    const result = await retryRunnable.invoke("Hello AI");

    console.log("\nFinal Result:", result);
  } catch (error) {
    console.error("Final Error:", error.message);
  }
}

testRetry();
