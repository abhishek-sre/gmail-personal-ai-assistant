
const oauth2Client = require("../config/google-oauth");
const { generateOAuthState } = require("../utils/oauth-state.utils");

async function googleAuth(req, res, next) {
  try {
    // Generate signed state using authenticated application user ID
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

module.exports = {
  googleAuth,
};
