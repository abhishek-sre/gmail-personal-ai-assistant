
const {
  trackTokenUsage,
  getTokenUsage,
} = require("../services/token-usage.service");

const user1 = "user_1";
const user2 = "user_2";

// User 1: First AI request
trackTokenUsage(user1, {
  input_tokens: 100,
  output_tokens: 50,
  total_tokens: 150,
});

// User 1: Second AI request
trackTokenUsage(user1, {
  input_tokens: 200,
  output_tokens: 100,
  total_tokens: 300,
});

// User 2: First AI request
trackTokenUsage(user2, {
  input_tokens: 80,
  output_tokens: 40,
  total_tokens: 120,
});

console.log("User 1 Usage:");
console.log(getTokenUsage(user1));

console.log("\nUser 2 Usage:");
console.log(getTokenUsage(user2));
