/**
 * Standardized API response helpers matching Devshree Jewellers API Documentation
 */
export const sendSuccess = (res, { data = {}, message = 'Operation successful', statusCode = 200 } = {}) => {
  return res.status(statusCode).json({
    success: true,
    data,
    message,
  });
};

export const sendError = (res, { message = 'Internal server error', statusCode = 500, code = 'INTERNAL_ERROR' } = {}) => {
  return res.status(statusCode).json({
    success: false,
    message,
    code,
  });
};
