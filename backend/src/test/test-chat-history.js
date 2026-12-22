
require("dotenv").config();

const { trimMessages } = require("../services/message-trimmer.service");



async function testAgent() {

    const messages = Array.from({ length: 15 }, (_, index) => ({
  role: index % 2 === 0 ? "user" : "assistant",
  content: `Message ${index + 1}`,
}));
  const trimmedMessages = trimMessages(messages, 5);

console.log("Original message count:", messages.length);

console.log("After trimming:", trimmedMessages.length);

console.log("\nRetained Messages:");
console.dir(trimmedMessages, { depth: null });
}

testAgent();

