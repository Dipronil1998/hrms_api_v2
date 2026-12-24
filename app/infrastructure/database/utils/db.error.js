class DbError extends Error {
  constructor(message, code, details = {}) {
    super(message);
    this.name = 'DbError';
    this.code = code;
    this.message = details;
    this.timestamp = new Date();
  }

  static notFound(resource, id) {
    return new DbError(`${resource} with id ${id} not found`, 'RESOURCE_NOT_FOUND', {
      resource,
      id,
    });
  }

  static invalidOperation(message, details) {
    return new DbError(message, 'INVALID_OPERATION', details);
  }

  static connectionError(message, details) {
    return new DbError(message, 'CONNECTION_ERROR', details);
  }

  static validationError(message, details) {
    return new DbError(message, 'VALIDATION_ERROR', details);
  }

  static transactionError(message, details) {
    return new DbError(message, 'TRANSACTION_ERROR', details);
  }
}
module.exports = DbError;
