/**
 * Comprehensive list of error messages and corresponding status codes used throughout the application.
 * @module error-messages
 */

const HTTP_STATUS = require('./status-codes.constant');

const ERROR_MESSAGES = {
  // 400 Bad Request
  BAD_REQUEST: {
    message: 'Bad request',
    statusCode: HTTP_STATUS.BAD_REQUEST,
  },
  INVALID_INPUT: {
    message: 'Invalid input provided',
    statusCode: HTTP_STATUS.BAD_REQUEST,
  },
  MISSING_FIELDS: {
    message: 'Required fields are missing',
    statusCode: HTTP_STATUS.BAD_REQUEST,
  },
  INVALID_JSON: {
    message: 'Invalid JSON format',
    statusCode: HTTP_STATUS.BAD_REQUEST,
  },

  // 401 Unauthorized
  UNAUTHORIZED: {
    message: 'Unauthorized access',
    statusCode: HTTP_STATUS.UNAUTHORIZED,
  },
  AUTHENTICATION_FAILED: {
    message: 'Authentication failed',
    statusCode: HTTP_STATUS.UNAUTHORIZED,
  },
  INVALID_TOKEN: {
    message: 'Invalid authentication token',
    statusCode: HTTP_STATUS.UNAUTHORIZED,
  },
  TOKEN_EXPIRED: {
    message: 'Authentication token has expired',
    statusCode: HTTP_STATUS.UNAUTHORIZED,
  },

  // 402 Payment Required
  PAYMENT_REQUIRED: {
    message: 'Payment required',
    statusCode: HTTP_STATUS.PAYMENT_REQUIRED,
  },

  // 403 Forbidden
  FORBIDDEN: {
    message: 'Access forbidden',
    statusCode: HTTP_STATUS.FORBIDDEN,
  },
  INSUFFICIENT_PERMISSIONS: {
    message: 'Insufficient permissions',
    statusCode: HTTP_STATUS.FORBIDDEN,
  },

  // 404 Not Found
  NOT_FOUND: {
    message: 'Resource not found',
    statusCode: HTTP_STATUS.NOT_FOUND,
  },
  USER_NOT_FOUND: {
    message: 'User not found',
    statusCode: HTTP_STATUS.NOT_FOUND,
  },
  PAGE_NOT_FOUND: {
    message: 'Page not found',
    statusCode: HTTP_STATUS.NOT_FOUND,
  },

  INVALID_USERNAME_AND_PASSWORD: {
    message: 'Invalid Username and Password',
    statusCode: HTTP_STATUS.NOT_FOUND,
  },

  // 405 Method Not Allowed
  METHOD_NOT_ALLOWED: {
    message: 'HTTP method not allowed',
    statusCode: HTTP_STATUS.METHOD_NOT_ALLOWED,
  },

  // 406 Not Acceptable
  NOT_ACCEPTABLE: {
    message: 'Not acceptable',
    statusCode: HTTP_STATUS.NOT_ACCEPTABLE,
  },

  // 407 Proxy Authentication Required
  PROXY_AUTHENTICATION_REQUIRED: {
    message: 'Proxy authentication required',
    statusCode: HTTP_STATUS.PROXY_AUTHENTICATION_REQUIRED,
  },

  // 408 Request Timeout
  REQUEST_TIMEOUT: {
    message: 'Request timed out',
    statusCode: HTTP_STATUS.REQUEST_TIMEOUT,
  },

  // 409 Conflict
  CONFLICT: {
    message: 'Conflict detected',
    statusCode: HTTP_STATUS.CONFLICT,
  },
  DUPLICATE_ENTRY: {
    message: 'Duplicate entry',
    statusCode: HTTP_STATUS.CONFLICT,
  },

  // 410 Gone
  GONE: {
    message: 'Resource no longer available',
    statusCode: HTTP_STATUS.GONE,
  },

  // 411 Length Required
  LENGTH_REQUIRED: {
    message: 'Content-Length header is required',
    statusCode: HTTP_STATUS.LENGTH_REQUIRED,
  },

  // 412 Precondition Failed
  PRECONDITION_FAILED: {
    message: 'Precondition failed',
    statusCode: HTTP_STATUS.PRECONDITION_FAILED,
  },

  // 413 Payload Too Large
  PAYLOAD_TOO_LARGE: {
    message: 'Payload too large',
    statusCode: HTTP_STATUS.PAYLOAD_TOO_LARGE,
  },

  // 414 URI Too Long
  URI_TOO_LONG: {
    message: 'URI too long',
    statusCode: HTTP_STATUS.URI_TOO_LONG,
  },

  // 415 Unsupported Media Type
  UNSUPPORTED_MEDIA_TYPE: {
    message: 'Unsupported media type',
    statusCode: HTTP_STATUS.UNSUPPORTED_MEDIA_TYPE,
  },

  // 416 Range Not Satisfiable
  RANGE_NOT_SATISFIABLE: {
    message: 'Range not satisfiable',
    statusCode: HTTP_STATUS.RANGE_NOT_SATISFIABLE,
  },

  // 417 Expectation Failed
  EXPECTATION_FAILED: {
    message: 'Expectation failed',
    statusCode: HTTP_STATUS.EXPECTATION_FAILED,
  },

  // 418 I'm a teapot
  IM_A_TEAPOT: {
    message: "I'm a teapot",
    statusCode: HTTP_STATUS.IM_A_TEAPOT,
  },

  // 422 Unprocessable Entity
  UNPROCESSABLE_ENTITY: {
    message: 'Unprocessable entity',
    statusCode: HTTP_STATUS.UNPROCESSABLE_ENTITY,
  },
  VALIDATION_ERROR: {
    message: 'Validation failed',
    statusCode: HTTP_STATUS.UNPROCESSABLE_ENTITY,
  },

  // 423 Locked
  LOCKED: {
    message: 'Resource is locked',
    statusCode: HTTP_STATUS.LOCKED,
  },

  // 424 Failed Dependency
  FAILED_DEPENDENCY: {
    message: 'Failed dependency',
    statusCode: HTTP_STATUS.FAILED_DEPENDENCY,
  },

  // 426 Upgrade Required
  UPGRADE_REQUIRED: {
    message: 'Upgrade required',
    statusCode: HTTP_STATUS.UPGRADE_REQUIRED,
  },

  // 428 Precondition Required
  PRECONDITION_REQUIRED: {
    message: 'Precondition required',
    statusCode: HTTP_STATUS.PRECONDITION_REQUIRED,
  },

  // 429 Too Many Requests
  TOO_MANY_REQUESTS: {
    message: 'Too many requests',
    statusCode: HTTP_STATUS.TOO_MANY_REQUESTS,
  },

  // 431 Request Header Fields Too Large
  REQUEST_HEADER_FIELDS_TOO_LARGE: {
    message: 'Request header fields too large',
    statusCode: HTTP_STATUS.REQUEST_HEADER_FIELDS_TOO_LARGE,
  },

  // 451 Unavailable For Legal Reasons
  UNAVAILABLE_FOR_LEGAL_REASONS: {
    message: 'Unavailable for legal reasons',
    statusCode: HTTP_STATUS.UNAVAILABLE_FOR_LEGAL_REASONS,
  },

  // 500 Internal Server Error
  INTERNAL_SERVER_ERROR: {
    message: 'Internal server error',
    statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR,
  },
  SERVER_ERROR: {
    message: 'An unexpected error occurred',
    statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR,
  },

  // 501 Not Implemented
  NOT_IMPLEMENTED: {
    message: 'Not implemented',
    statusCode: HTTP_STATUS.NOT_IMPLEMENTED,
  },

  // 502 Bad Gateway
  BAD_GATEWAY: {
    message: 'Bad gateway',
    statusCode: HTTP_STATUS.BAD_GATEWAY,
  },

  // 503 Service Unavailable
  SERVICE_UNAVAILABLE: {
    message: 'Service unavailable',
    statusCode: HTTP_STATUS.SERVICE_UNAVAILABLE,
  },

  // 504 Gateway Timeout
  GATEWAY_TIMEOUT: {
    message: 'Gateway timeout',
    statusCode: HTTP_STATUS.GATEWAY_TIMEOUT,
  },

  // 505 HTTP Version Not Supported
  HTTP_VERSION_NOT_SUPPORTED: {
    message: 'HTTP version not supported',
    statusCode: HTTP_STATUS.HTTP_VERSION_NOT_SUPPORTED,
  },

  // Custom Application Errors
  DATABASE_ERROR: {
    message: 'Database error',
    statusCode: HTTP_STATUS.BAD_REQUEST,
  },
  EXTERNAL_SERVICE_ERROR: {
    message: 'External service error',
    statusCode: HTTP_STATUS.BAD_GATEWAY,
  },
  AUTHENTICATION_TIMEOUT: {
    message: 'Authentication timed out',
    statusCode: HTTP_STATUS.UNAUTHORIZED,
  },
  SESSION_EXPIRED: {
    message: 'Session has expired',
    statusCode: HTTP_STATUS.UNAUTHORIZED,
  },
  EMAIL_NOT_VERIFIED: {
    message: 'Email not verified',
    statusCode: HTTP_STATUS.FORBIDDEN,
  },
  RESOURCE_CONFLICT: {
    message: 'Resource conflict',
    statusCode: HTTP_STATUS.CONFLICT,
  },
  INVALID_FILE_FORMAT: {
    message: 'Invalid file format',
    statusCode: HTTP_STATUS.UNSUPPORTED_MEDIA_TYPE,
  },
  FILE_TOO_LARGE: {
    message: 'File size exceeds the limit',
    statusCode: HTTP_STATUS.PAYLOAD_TOO_LARGE,
  },
  RATE_LIMIT_EXCEEDED: {
    message: 'Rate limit exceeded',
    statusCode: HTTP_STATUS.TOO_MANY_REQUESTS,
  },
  EMPLOYEE_NOT_FOUND: {
    message: 'Employee not found',
    statusCode: HTTP_STATUS.NOT_FOUND,
  },
  INVALID_EMAIL: {
    message: 'Invalid email address',
    statusCode: HTTP_STATUS.BAD_REQUEST,
  },
};

module.exports = ERROR_MESSAGES;
