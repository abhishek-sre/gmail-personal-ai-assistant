
const emailAgent = require("../agents/email.agent");

const {
  getChatHistory,
  addMessage,
} = require("../services/persistent-chat-history.service");

const {
  trimMessagesByTokens,
} = require("../services/token-trimmer.service");

async function sendMessage(req, res, next) {
  try {
    const userId = req.user.id;
    const { sessionId, message } = req.body;

    if (!sessionId || !message?.trim()) {
      return res.status(400).json({
        success: false,
        message: "sessionId and message are required",
      });
    }

    const history = await getChatHistory(userId, sessionId);

    const messages = [
      ...history.map((item) => ({
        role: item.role,
        content: item.content,
      })),
      {
        role: "user",
        content: message,
      },
    ];

    const trimResult = await trimMessagesByTokens(messages, 1000);

    const result = await emailAgent.invoke({
      messages: trimResult.messages,
    });

    const aiResponse = result.messages.at(-1);

    await addMessage(userId, sessionId, {
      role: "assistant",
      content: aiResponse.content,
    });

    return res.json({
      success: true,
      data: {
        userId,
        sessionId,
        message,
        response: aiResponse.content,
      },
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  sendMessage,
};
