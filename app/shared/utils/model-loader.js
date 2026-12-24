const fs = require('fs');
const path = require('path');
const { logger } = require('../../infrastructure/logging/logger');

function modelLoader(sequelize) {
  const models = {};
  const modulesPath = path.join(__dirname, '../../modules');

  fs.readdirSync(modulesPath).forEach((module) => {
    const modelPath = path.join(modulesPath, module, 'models');
    if (fs.existsSync(modelPath)) {
      fs.readdirSync(modelPath).forEach((file) => {
        if (file.endsWith('.js')) {
          const modelDefinition = require(path.join(modelPath, file));
          if (typeof modelDefinition === 'function') {
            const model = modelDefinition(sequelize);
            models[model.name] = model;
          } else {
            logger.warn(`Warning: Model file ${file} in ${module} does not export a function.`);
          }
        }
      });
    }
  });

  // Associate models
  Object.keys(models).forEach((modelName) => {
    if (models[modelName].associate) {
      models[modelName].associate(models);
    }
  });

  return models;
}

module.exports = modelLoader;
