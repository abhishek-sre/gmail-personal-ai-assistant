const { z } = require("zod");

const emailClassificationSchema = z.object({
  priority: z.enum(["HIGH", "MEDIUM", "LOW"]),

  category: z.enum([
    "INTERVIEW",
    "MEETING",
    "PROJECT_UPDATE",
    "JOB_ALERT",
    "OTHER",
  ]),

  actionRequired: z.boolean(),

  summary: z.string(),
});

module.exports = {
  emailClassificationSchema,
};