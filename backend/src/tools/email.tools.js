
const { tool } = require("@langchain/core/tools");
const { z } = require("zod");
const {
  getLatestEmails: fetchLatestEmails,
  getUnreadEmailCount: fetchUnreadEmailCount,
} = require("../services/gmail.service");

const getLatestEmails = tool(
  async ({ limit }) => {
    const emails = await fetchLatestEmails(limit);
    return emails;
  },
  {
    name: "get_latest_emails",
    description: "Use this tool whenever the user asks to fetch, show, or list recent emails.",
    schema: z.object({
      limit: z.number().describe("Number of latest emails to fetch"),
    }),
  }
);


const getUnreadEmailCount = tool(
  async () => {

    return await fetchUnreadEmailCount();
    
  },
  {
    name: "get_unread_email_count",
    description: "Use this tool whenever the user asks about unread email count or how many unread emails are in the inbox.",
    schema: z.object({}),
  }
);

module.exports = { getLatestEmails,getUnreadEmailCount };
