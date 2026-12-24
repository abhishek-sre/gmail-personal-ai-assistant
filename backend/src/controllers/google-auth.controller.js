
const oauth2Client = require("../config/google-oauth");
const { generateOAuthState } = require("../utils/oauth-state.utils");

const {
  getConnectedAccountStatus,
  disconnectAccount,
} = require("../services/connected-account.service");

async function googleAuth(req, res, next) {
  try {
    const state = generateOAuthState(req.user.id);

    const authUrl = oauth2Client.generateAuthUrl({
      access_type: "offline",
      prompt: "consent",
      state,
      scope: [
        "https://www.googleapis.com/auth/gmail.readonly",
        "https://www.googleapis.com/auth/gmail.send",
      ],
    });

    res.json({
      success: true,
      authUrl,
    });
  } catch (error) {
    next(error);
  }
}

async function getGoogleConnectionStatus(req, res, next) {
  try {
    const account = await getConnectedAccountStatus(
      req.user.id,
      "google"
    );

    res.json({
      success: true,
      connected: Boolean(account),
      account: account
        ? {
            email: account.google_email,
            provider: account.provider,
            connectedAt: account.created_at,
          }
        : null,
    });
  } catch (error) {
    next(error);
  }
}

async function disconnectGoogleAccount(req, res, next) {
  try {
    const account = await disconnectAccount(req.user.id, "google");

    res.json({
      success: true,
      disconnected: Boolean(account),
      message: account
        ? "Google account disconnected successfully"
        : "No Google account was connected",
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  googleAuth,
  getGoogleConnectionStatus,
  disconnectGoogleAccount,
};
