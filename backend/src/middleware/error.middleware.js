const logger = require("../config/logger");
function errorMiddleware(err, req, res, next) {
    
    logger.error("API Error", {
        message: err.message,
        stack: err.stack,
        path: req.originalUrl,
        method: req.method,
    });

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500
        ? "Internal Server Error"
        : err.message,
  });
}

module.exports = errorMiddleware;