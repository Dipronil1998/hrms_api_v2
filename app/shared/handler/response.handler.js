/**
 * Response handlers for success and error responses.
 * @module responseHandler
 */

const HTTP_STATUS = require('../constants/status-codes.constant');

/**
 * Send a success response.
 * @param {object} res - Express response object.
 * @param {number} statusCode - HTTP status code.
 * @param {object} data - Data to send in the response.
 */
function successResponse(res, statusCode = HTTP_STATUS.OK, data = {}) {
  res.status(statusCode).json({
    status: 'success',
    data,
  });
}

/**
 * Send an error response.
 * @param {object} res - Express response object.
 * @param {Error} err - Error object.
 */
function errorResponse(res, err) {
  const response = {
    status: 'error',
    message: err?.message || 'An unexpected error occurred.',
    details: err?.details || null,
    validationErrors: err?.validationErrors || [],
  };
  if (process.env.NODE_ENV === 'development') {
    response.stack = err.stack;
  }
  res.status(err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR).json(response);
}

module.exports = {
  successResponse,
  errorResponse,
};
