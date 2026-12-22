
require("dotenv").config();

const {
  encryptToken,
  decryptToken,
} = require("../services/token-encryption.service");

const originalToken = "test-refresh-token-123";

const encryptedToken = encryptToken(originalToken);
const decryptedToken = decryptToken(encryptedToken);

console.log("Original Token:", originalToken);
console.log("Encrypted Token:", encryptedToken);
console.log("Decrypted Token:", decryptedToken);

console.log(
  "Encryption Test:",
  originalToken === decryptedToken ? "PASSED" : "FAILED"
);
