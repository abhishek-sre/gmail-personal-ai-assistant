
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const app = express();
const allowedOrigins = [
  "http://localhost:5173",
  "https://gmail-personal-ai-assistant.vercel.app",
  "https://gmail-ai-assistant.gyanimeter.co.in"
];
app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}));

app.use(express.json());
app.use(cookieParser());
const errorMiddleware = require("./middleware/error.middleware");
const requestLogger = require("./middleware/request-logger.middleware");
const apiLimiter = require("./middleware/rate-limit.middleware");
const streamRoutes = require("./routes/stream.routes");
const chatRoutes = require("./routes/chat.routes");
const googleAuthRoutes = require("./routes/google-auth.routes");
const gmailRoutes = require("./routes/gmail.routes");
const emailClassificationRoutes = require("./routes/email-classification.routes");
const emailDraftRoutes = require("./routes/email-draft.routes");
const dashboardAnalyticsRoutes = require("./routes/dashboard-analytics.routes");
const dashboardActivityRoutes = require("./routes/dashboard-activity.routes");
const aiInsightsRoutes = require("./routes/ai-insights.routes");
const emailSummaryRoutes = require("./routes/email-summary.routes");
const authRoutes = require("./routes/auth.routes");
app.use(requestLogger);
app.use(apiLimiter);

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Personal AI Assistant API is running"
  });
});

app.get("/api/test-error", (req, res, next) => {
  const error = new Error("Something went wrong");

  error.statusCode = 400;

  next(error);
});

app.use("/api/stream", streamRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/auth", googleAuthRoutes);
app.use("/api/gmail", gmailRoutes);
app.use("/api/email-classification", emailClassificationRoutes);
app.use("/api/email-drafts", emailDraftRoutes);
app.use("/api/dashboard-analytics", dashboardAnalyticsRoutes);
app.use("/api/dashboard-activity", dashboardActivityRoutes);
app.use("/api/ai-insights", aiInsightsRoutes);
app.use("/api/email-summary", emailSummaryRoutes);
app.use("/api/userauth", authRoutes);

const PORT = process.env.PORT || 5000;


app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
