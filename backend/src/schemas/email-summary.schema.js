
const { z } = require("zod");

const emailSummarySchema = z.object({
  summary: z.string(),
  keyPoints: z.array(z.string()),
  actionRequired: z.boolean(),
  actionItems: z.array(z.string()),
  deadline: z.string().nullable(),
});

module.exports = {
  emailSummarySchema,
};
