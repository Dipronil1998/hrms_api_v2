require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const swaggerUi = require('swagger-ui-express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cors = require('cors');
const swaggerFile = require('../swagger/swagger');
const { httpLogger, logger, structuredLog } = require('./infrastructure/logging/logger');
const apiRoutes = require('./routes');
const attachRequestData = require('./middleware/attach-request-data.middleware');
const database = require('./config/database');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler.middleware');
const basicAuth = require('../swagger/swagger.aauth.middleware'); // Adjust the path as necessary

const app = express();

// Security headers
app.use(helmet());

// CORS setup
app.use(cors());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10000, // limit each IP to 100 requests per windowMs
});

app.use(limiter);

app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true  }));
app.use(cookieParser());

// Use the HTTP logger middleware
app.use(httpLogger);
app.use(attachRequestData);

app.use(express.static(`${__dirname}/../`));

// Log all incoming requests
app.use((req, res, next) => {
  structuredLog('info', 'Incoming request', {
    method: req.method,
    url: req.url,
    ip: req.ip,
  });
  next();
});

/**
 * Mounts the API routes at the /api path.
 */
app.get('/favicon.ico', (req, res) => res.status(204).end());
app.use('/v1', apiRoutes);

/**
 * Serves the Swagger API documentation at the /api-docs path.
 */
const swaggerUiOptions = {
  explorer: true,
  swaggerOptions: {
    tagsSorter: 'alpha',
    operationsSorter: 'alpha',
    docExpansion: 'list',
  },
};
app.use('/api-docs', basicAuth, swaggerUi.serve, swaggerUi.setup(swaggerFile, swaggerUiOptions));

/**
 * 404 Handler
 */
app.use((req, res, next) => {
  const error = new Error('Route Not Found');
  error.status = 404;
  next(error);
});

/**
 * Error handling middleware.
 */

app.use(notFoundHandler);
app.use(errorHandler);

// Function to initialize the app
const initializeApp = async () => {
  try {
    // Initialize database connection
    await database.connect();
    logger.info('Database connection established successfully');
    return app;
  } catch (error) {
    logger.error('Failed to initialize database:', error);
    throw error;
  }
};

module.exports = initializeApp;
