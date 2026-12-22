
const oauth2Client = require("../config/google-oauth");

const {
  encryptToken,
} = require("../services/token-encryption.service");

const {
  saveConnectedAccount,
} = require("../services/connected-account.service");

const {
  verifyOAuthState,
} = require("../utils/oauth-state.utils");

async function googleAuthCallback(req, res, next) {
  try {
    const { code, state } = req.query;

    if (!code) {
      return res.status(400).json({
        success: false,
        message: "Authorization code is missing",
      });
    }

    if (!state || typeof state !== "string") {
      return res.status(400).json({
        success: false,
        message: "OAuth state is missing or invalid",
      });
    }

    // Verify state and retrieve authenticated application user ID
    const userId = verifyOAuthState(state);

    // Exchange authorization code for Google tokens
    const { tokens } = await oauth2Client.getToken(code);

    oauth2Client.setCredentials(tokens);

    if (tokens.refresh_token) {
      const encryptedToken = encryptToken(tokens.refresh_token);

      await saveConnectedAccount(
        userId,
        "google",
        encryptedToken
      );
    }

    console.log("Google OAuth successful for user:", userId);

    return res.json({
      success: true,
      message: "Google account connected successfully",
      refreshTokenSaved: Boolean(tokens.refresh_token),
    });
  } catch (error) {
    console.error("GOOGLE OAUTH CALLBACK ERROR:", error.message);
    next(error);
  }
}

module.exports = {
  googleAuthCallback,
};
