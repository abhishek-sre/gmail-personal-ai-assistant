
const jwt = require("jsonwebtoken");

function generateOAuthState(userId) {
  return jwt.sign(
    {
      userId,
      purpose: "google-oauth",
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "10m",
    }
  );
}

function verifyOAuthState(state) {
  const decoded = jwt.verify(
    state,
    process.env.JWT_SECRET
  );

  if (decoded.purpose !== "google-oauth" || !decoded.userId) {
    throw new Error("Invalid OAuth state");
  }

  return decoded.userId;
}

module.exports = {
  generateOAuthState,
  verifyOAuthState,
};
