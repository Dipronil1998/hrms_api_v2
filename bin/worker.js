const http = require('http');
const initializeApp = require('../app/app');
const { logger, structuredLog, logError } = require('../app/infrastructure/logging/logger');
const database = require('../app/config/database');

let server;
let port;

function normalizePort(val) {
  const portNum = parseInt(val, 10);

  if (Number.isNaN(portNum)) {
    return val;
  }

  if (portNum >= 0) {
    return portNum;
  }

  return false;
}

function onError(error) {
  if (error.syscall !== 'listen') {
    throw error;
  }

  const bind = typeof port === 'string' ? `Pipe ${port}` : `Port ${port}`;

  switch (error.code) {
    case 'EACCES':
      logError(error, { bind, message: `${bind} requires elevated privileges` });
      process.exit(1);
      break;
    case 'EADDRINUSE':
      logError(error, { bind, message: `${bind} is already in use` });
      process.exit(1);
      break;
    default:
      throw error;
  }
}

function onListening() {
  const addr = server.address();
  const bind = typeof addr === 'string' ? `pipe ${addr}` : `port ${addr.port}`;
  structuredLog('info', `Listening on ${bind}`, { address: addr });
}

async function closeHttpServer() {
  return new Promise((resolve) => {
    server.close(async () => {
      logger.info('HTTP server closed');
      await database.close();
      resolve();
    });
  });
}

async function startServer() {
  try {
    const app = await initializeApp();
    port = normalizePort(process.env.PORT || '3000');
    app.set('port', port);

    server = http.createServer(app);

    server.listen(port);
    server.on('error', onError);
    server.on('listening', onListening);

    process.on('SIGTERM', async () => {
      logger.info('SIGTERM signal received in worker: closing HTTP server and DB connection');
      await closeHttpServer();
      await database.close();
      process.exit(0);
    });
  } catch (error) {
    logger.error('Failed to start worker:', error);
    process.exit(1);
  }
}

startServer();
