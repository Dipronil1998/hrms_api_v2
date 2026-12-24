const ERROR_MESSAGES = require('../constants/error-messages.constant');

class CustomError extends Error {
  constructor(type, messageKey, details = null) {
    const errorInfo = ERROR_MESSAGES[messageKey] || ERROR_MESSAGES.INTERNAL_SERVER_ERROR;
    super(errorInfo.message);
    this.name = type;
    this.statusCode = errorInfo.statusCode;
    this.details = details;
  }
}

module.exports = CustomError;
