require("dotenv").config();

const {
  getChatHistory,
} = require("../services/persistent-chat-history.service");

async function testFetchHistory() {
  const history = await getChatHistory(
    "user_1",
    "b99de184-b14d-491c-9b04-2c4173d7bc2f"
  );

  console.log("History after restart:");
  console.dir(history, { depth: null });
}

testFetchHistory().catch(console.error);