
const { google } = require("googleapis");
const { getConnectedAccount } = require("./connected-account.service");
const { decryptToken } = require("./token-encryption.service");

async function createGmailClient(userId) {
  if (!userId) {
    throw new Error("Authenticated user ID is required");
  }

  const account = await getConnectedAccount(userId, "google");

  if (!account) {
    throw new Error("Google account is not connected");
  }

  const refreshToken = decryptToken(
    account.refresh_token_encrypted
  );

  // Create a separate OAuth client for each user
  const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
  );

  oauth2Client.setCredentials({
    refresh_token: refreshToken,
  });

  return google.gmail({
    version: "v1",
    auth: oauth2Client,
  });
}

async function getLatestEmails(userId, limit = 5) {
  const gmail = await createGmailClient(userId);

  const response = await gmail.users.messages.list({
    userId: "me",
    maxResults: limit,
  });

  const messages = response.data.messages || [];

  const emails = await Promise.all(
    messages.map(async (message) => {
      const emailResponse = await gmail.users.messages.get({
        userId: "me",
        id: message.id,
        format: "full",
      });

      const email = emailResponse.data;
      const headers = email.payload.headers || [];

      const getHeader = (name) =>
        headers.find(
          (header) =>
            header.name.toLowerCase() === name.toLowerCase()
        )?.value || "";

      return {
        id: email.id,
        threadId: email.threadId,
        sender: getHeader("From"),
        subject: getHeader("Subject"),
        date: getHeader("Date"),
        snippet: email.snippet,
        body: extractEmailBody(email.payload),
        isUnread: email.labelIds?.includes("UNREAD") || false,
      };
    })
  );

  return emails;
}

async function getUnreadEmailCount(userId) {
  const gmail = await createGmailClient(userId);

  const response = await gmail.users.labels.get({
    userId: "me",
    id: "UNREAD",
  });

  return {
    unreadCount: response.data.messagesUnread || 0,
  };
}

function extractEmailBody(payload) {
  if (!payload) return "";

  if (payload.body?.data) {
    return Buffer.from(
      payload.body.data,
      "base64url"
    ).toString("utf8");
  }

  const parts = payload.parts || [];

  for (const part of parts) {
    if (part.mimeType === "text/plain" && part.body?.data) {
      return Buffer.from(
        part.body.data,
        "base64url"
      ).toString("utf8");
    }
  }

  for (const part of parts) {
    const body = extractEmailBody(part);
    if (body) return body;
  }

  return "";
}

async function sendEmail({ userId, recipient, subject, body }) {
  const gmail = await createGmailClient(userId);

  const message = [
    `To: ${recipient}`,
    `Subject: ${subject}`,
    "Content-Type: text/plain; charset=utf-8",
    "",
    body,
  ].join("\n");

  const encodedMessage = Buffer
    .from(message)
    .toString("base64url");

  const response = await gmail.users.messages.send({
    userId: "me",
    requestBody: {
      raw: encodedMessage,
    },
  });

  return {
    messageId: response.data.id,
    threadId: response.data.threadId,
  };
}

module.exports = {
  getLatestEmails,
  getUnreadEmailCount,
  sendEmail,
};
