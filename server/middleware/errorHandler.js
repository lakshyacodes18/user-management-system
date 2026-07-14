/**
 * Catches errors thrown/forwarded (via next(err)) from anywhere in the app
 * and returns a consistent JSON error response.
 * Must be registered LAST, after all routes.
 */
export const errorHandler = (err, req, res, next) => {
  console.error("Unhandled error:", err);

  const statusCode = err.statusCode && Number.isInteger(err.statusCode) ? err.statusCode : 500;
  const message = statusCode === 500 ? "Internal Server Error" : err.message || "Something went wrong";

  res.status(statusCode).json({
    success: false,
    message,
  });
};

/**
 * Handles requests to routes that don't exist.
 */
export const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: "Resource not found",
  });
};
