
const express = require("express");

const router = express.Router();

const chatModel = require("../config/llm");

const {
  authenticateUser,
} = require("../middleware/auth.middleware");

router.get("/test", authenticateUser, async (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  try {
    const stream = await chatModel.stream(
      "Explain Agentic AI in 3 simple sentences."
    );

    for await (const chunk of stream) {
      if (!chunk.content) {
        continue;
      }

      res.write(`data: ${JSON.stringify(chunk.content)}\n\n`);
    }

    res.write("data: [DONE]\n\n");
    res.end();
  } catch (error) {
    console.error("Streaming error:", error);

    if (!res.writableEnded) {
      res.write(`event: error\ndata: ${JSON.stringify({
        message: "AI streaming failed",
      })}\n\n`);

      res.end();
    }
  }
});

module.exports = router;
