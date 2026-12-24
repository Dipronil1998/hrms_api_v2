const fs = require('fs');
const path = require('path');
const express = require('express');
const { logger } = require('./infrastructure/logging/logger');
const container = require('./dependency-container'); // Import the DI container

const router = express.Router();

const modulesPath = path.join(__dirname, 'modules');

fs.readdirSync(modulesPath).forEach((module) => {
  const routesPath = path.join(modulesPath, module, 'routes.js');
  if (fs.existsSync(routesPath)) {
    try {
      const routes = require(routesPath);

      // Ensure the module exports a function
      if (typeof routes === 'function') {
        const moduleRouter = routes(container);
        // Check if the returned value is an Express Router
        if (typeof moduleRouter === 'function' || moduleRouter.stack) {
          router.use(`/${module}`, moduleRouter);
        } else {
          logger.warn(`Warning: ${module}/routes.js did not return a valid router. Skipping.`);
        }
      } else {
        logger.warn(`Warning: ${module}/routes.js does not export a function. Skipping.`);
      }
    } catch (error) {
      console.error(error);
      logger.error(`Error loading routes for module ${module}:`, error);
    }
  }
});

module.exports = router;
