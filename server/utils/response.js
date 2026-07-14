/**
 * Standardized response helpers so every endpoint returns the same
 * response envelope: { success, message, data | errors }.
 */

export const sendSuccess = (res, { statusCode = 200, message = "Success", data = null }) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

export const sendError = (res, { statusCode = 500, message = "Internal Server Error", errors = null }) => {
  const body = { success: false, message };
  if (errors) body.errors = errors;
  return res.status(statusCode).json(body);
};
