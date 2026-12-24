const pino = require('pino');
const path = require('path');
const { hostname } = require('node:os');
const { v4: uuidv4 } = require('uuid');

const logDir = 'logs';
const getCurrentLogFile = () => {
  const now = new Date();
  return path.join(logDir, `app-${now.toISOString().split('T')[0]}.log`);
};

function formatResponseTime(time) {
  if (time < 1000) return `${time.toFixed(2)}ms`;
  if (time < 60000) return `${(time / 1000).toFixed(2)}s`;
  if (time < 3600000) return `${(time / 60000).toFixed(2)}min`;
  return `${(time / 3600000).toFixed(2)}h`;
}

const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  redact: ['req.headers.authorization', 'req.headers.cookie'],
  transport: {
    targets: [
      {
        target: 'pino/file',
        options: { destination: getCurrentLogFile(), mkdir: true },
        level: 'info',
      },
      {
        target: 'pino-pretty',
        options: {
          colorize: true,
          ignore: 'pid,hostname',
          translateTime: 'SYS:standard',
        },
        level: 'debug',
      },
    ],
  },
  mixin() {
    return {
      env: process.env.NODE_ENV,
      hostname: hostname(),
      pid: process.pid,
    };
  },
});

const createRequestLogger = (requestId) => logger.child({ requestId });

// Performance monitoring
const startTimer = () => {
  const start = process.hrtime();
  return () => {
    const end = process.hrtime(start);
    return (end[0] * 1e3 + end[1] * 1e-6).toFixed(3);
  };
};
// Error serializer
const errorSerializer = (error) => {
  return {
    message: error.message,
    code: error.code,
    stack: error.stack,
  };
};

const httpLogger = require('pino-http')({
  logger,
  genReqId: (req) => req.id || uuidv4(),
  customSuccessMessage: (res) => {
    const method = res?.method || 'UNKNOWN';
    const url = res?.originalUrl || res?.url || 'UNKNOWN';
    const status = res.statusCode || 'UNKNOWN';
    const time = res.responseTime;
    const formattedTime = formatResponseTime(time);
    return `${method} ${url} completed with status ${status} in ${formattedTime}`;
  },
  customErrorMessage: (error, res) => {
    const method = res?.method || 'UNKNOWN';
    const url = res?.originalUrl || res?.url || 'UNKNOWN';
    const status = res.status || 'UNKNOWN';
    return `${method} ${url} failed with status ${status}`;
  },
  customAttributeKeys: {
    req: 'request',
    res: 'response',
    err: 'error',
    responseTime: 'timeTaken',
  },
  serializers: {
    req: (req) => ({
      method: req.method,
      url: req.url,
      path: req.path,
      parameters: req.params,
      query: req.query,
      headers: {
        'user-agent': req.headers['user-agent'],
        'content-type': req.headers['content-type'],
        accept: req.headers.accept,
      },
    }),
    res: (res) => {
      // const headers = res.getHeaders ? res.getHeaders() : res.headers;
      return {
        statusCode: res.statusCode,
        // headers: headers,
        url: res.req?.originalUrl || res.req?.url,
        method: res.req?.method,
      };
    },
    err: errorSerializer,
  },
  // wrapSerializers: false,
  customProps: (req, res) => {
    const stopTimer = startTimer();
    res.on('finish', () => {
      req.log.info({ responseTime: stopTimer() }, 'request completed');
    });
    return {
      requestId: req.id,
    };
  },
});

// Structured logging helper
const structuredLog = (type, message, data = {}) => {
  logger[type]({ ...data, message });
};

// Application-wide error logger
const logError = (error, context = {}) => {
  logger.error({
    err: errorSerializer(error),
    context,
    message: 'An error occurred',
  });
};
module.exports = {
  logger,
  createRequestLogger,
  httpLogger,
  structuredLog,
  logError,
};
