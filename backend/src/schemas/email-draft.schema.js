const { z } = require("zod");

const emailDraftSchema = z.object({
  recipient: z.string(),
  subject: z.string(),
  body: z.string(),
});

module.exports = { emailDraftSchema };