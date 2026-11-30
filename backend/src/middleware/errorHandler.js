import { sendError } from '../utils/apiResponse.js';
import { config } from '../config/env.js';

export const notFoundHandler = (req, res, next) => {
  return sendError(res, {
    message: `Endpoint not found: ${req.method} ${req.originalUrl}`,
    statusCode: 404,
    code: 'ROUTE_NOT_FOUND',
  });
};

export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'An unexpected error occurred';
  const code = err.code || 'INTERNAL_SERVER_ERROR';

  if (!config.isProduction) {
    console.error(`[Error] ${req.method} ${req.originalUrl}:`, err);
  }

  return sendError(res, {
    message,
    statusCode,
    code,
  });
};
