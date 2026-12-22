const { RunnableLambda } = require("@langchain/core/runnables");

function withErrorHandling(runnable, fallbackValue) {
  return RunnableLambda.from(async (input) => {
    try {
      return await runnable.invoke(input);
    } catch (error) {
      console.error("Chain Error:", error.message);

      return fallbackValue;
    }
  });
}

module.exports={
    withErrorHandling
}