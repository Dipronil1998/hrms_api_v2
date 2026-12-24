const { ValidationError } = require('sequelize');
const { DatabaseError } = require('pg');
const CustomError = require('../shared/utils/CustomError');
const {
  VALIDATION_ERROR,
  DATABASE_ERROR,
  GENERAL_ERROR,
  NOT_FOUND_ERROR,
} = require('../shared/constants/error-type.constant');
const ErrorTypes = require('../shared/constants/error-type.constant');
const { logger } = require('../infrastructure/logging/logger');
const { handleJoiError } = require('../shared/utils/joiErrorHandler');
const { cleanText } = require('../shared/utils/sanitizer.utill');
const {
  BAD_REQUEST: INTERNAL_SERVER_ERROR,
} = require('../shared/constants/error-messages.constant');

const errorHandler = (err, req, res, _next) => {
  logger.error(err);

  let error = err;

  // Handle Joi validation errors
  if (Array.isArray(err) && err.length > 0 && err[0].field) {
    error = handleJoiError(err);
  }
  // Convert Sequelize validation errors
  if (err instanceof ValidationError) {
    error = new CustomError(
      VALIDATION_ERROR,
      'BAD_REQUEST',
      err.errors.map((e) => ({ field: e.path, message: e.message }))
    );
  }

  // Convert PostgreSQL errors
  if (err instanceof DatabaseError) {
    error = new CustomError(DATABASE_ERROR, 'BAD_REQUEST', {
      code: err.code,
      detail: cleanText(err.detail || err),
    });
  }

  // Handle custom errors
  if (error instanceof CustomError) {
    return res.status(error.statusCode).json({
      type: error.name,
      message: error.message,
      details: error.details,
    });
  }

  if (error.statusCode === undefined) {
    // Handle unknown errors
    return res.status(INTERNAL_SERVER_ERROR.statusCode).json({
      type: GENERAL_ERROR,
      message: err.message || INTERNAL_SERVER_ERROR.message,
    });
  } else {
    // Handle unknown errors
    return res.status(error.statusCode).json({
      type: GENERAL_ERROR,
      message: err.message || INTERNAL_SERVER_ERROR.message,
    });
  }
};

// notFoundHandler.js
const notFoundHandler = (req, res, next) => {
  const error = new CustomError(NOT_FOUND_ERROR, 'NOT_FOUND');
  next(error);
};

module.exports = {
  ErrorTypes,
  CustomError,
  errorHandler,
  notFoundHandler,
};
