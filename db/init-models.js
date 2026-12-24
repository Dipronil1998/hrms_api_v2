const fs = require('fs');
const path = require('path');
const { DataTypes } = require('sequelize');

function initModels(sequelize) {
  const models = {};
  const modulesDir = path.join(__dirname, '..', 'app', 'modules');

  // Function to recursively search for model files
  const loadModelsRecursively = (dir) => {
    fs.readdirSync(dir).forEach((file) => {
      const fullPath = path.join(dir, file);
      if (fs.statSync(fullPath).isDirectory()) {
        loadModelsRecursively(fullPath);
      } else if (
        file.endsWith('.js') &&
        !file.startsWith('index') &&
        path.basename(dir) === 'models'
      ) {
        const model = require(fullPath)(sequelize, DataTypes);
        if (model.name) {
          models[model.name] = model;
        }
      }
    });
  };

  // Load all models from modules subdirectories
  loadModelsRecursively(modulesDir);

  // Set up associations
  Object.keys(models).forEach((modelName) => {
    if (models[modelName].associate) {
      models[modelName].associate(models);
    }
  });

  return models;
}

module.exports = initModels;
