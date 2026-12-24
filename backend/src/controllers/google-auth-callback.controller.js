
const { google } = require("googleapis");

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

    const userId = verifyOAuthState(state);

    const { tokens } = await oauth2Client.getToken(code);

    if (!tokens.refresh_token) {
      throw new Error(
        "Google did not return a refresh token. Please reconnect with consent."
      );
    }

    const userOAuthClient = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      process.env.GOOGLE_REDIRECT_URI
    );

    userOAuthClient.setCredentials(tokens);

    // Fetch connected Gmail account details
    const gmail = google.gmail({
      version: "v1",
      auth: userOAuthClient,
    });

    const profile = await gmail.users.getProfile({
      userId: "me",
    });

    const googleEmail = profile.data.emailAddress;

    if (!googleEmail) {
      throw new Error("Unable to retrieve connected Gmail address");
    }

    const encryptedToken = encryptToken(tokens.refresh_token);

    await saveConnectedAccount(
      userId,
      "google",
      encryptedToken,
      googleEmail
    );

    console.log(
      "Google OAuth successful for user:",
      userId,
      googleEmail
    );

    return res.redirect(
      `${process.env.FRONTEND_URL}/settings?gmail=connected`
    );

  } catch (error) {
    console.error("GOOGLE OAUTH CALLBACK ERROR:", error.message);
    next(error);
  }
}

module.exports = {
  googleAuthCallback,
};
