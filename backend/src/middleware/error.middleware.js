import { ApiError } from "../utils/ApiError.js";
import { env } from "../config/env.js";

export function notFound(req, res, next) {
  next(
    new ApiError(
      404,
      `Route not found: ${req.method} ${req.path}`
    )
  );
}

export function errorHandler(
  error,
  req,
  res,
  next
) {
  if (res.headersSent) {
    return next(error);
  }

  let statusCode = 500;
  let message = "Internal server error";
  let errors = [];

  if (error instanceof ApiError) {
    statusCode = error.statusCode;
    message = error.message;
    errors = error.errors;
  } else if (error.name === "ValidationError") {
    statusCode = 400;
    message = "Validation failed";

    errors = Object.values(error.errors).map(
      (item) => ({
        field: item.path,
        message: item.message
      })
    );
  } else if (error.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource identifier";
  } else if (error.code === 11000) {
    statusCode = 409;
    message = "Resource already exists";
  } else if (error.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Invalid JSON request body";
  } else if (error.type === "entity.too.large") {
    statusCode = 413;
    message = "Request body is too large";
  }

  if (statusCode >= 500) {
    console.error(error);
  }

  const response = {
    statusCode,
    success: false,
    message,
    errors
  };

  if (env.nodeEnv === "development") {
    response.stack = error.stack;
  }

  res.status(statusCode).json(response);
}