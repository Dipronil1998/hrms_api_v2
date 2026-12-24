const fs = require('fs');
const path = require('path');

class ModelRegistry {
  constructor() {
    this.models = {};
    this.modelsByTable = {};
    this.loadModels();
  }

  loadModels() {
    try {
      const modelsPath = path.join(__dirname);
      const modelFiles = fs
        .readdirSync(modelsPath)
        .filter(
          (file) => file.endsWith('.model.js') && file !== 'index.js' && file !== 'base.model.js'
        );

      modelFiles.forEach((file) => {
        const ModelClass = require(path.join(modelsPath, file));
        if (ModelClass.tableName) {
          this.models[ModelClass.name] = ModelClass;
          this.modelsByTable[ModelClass.tableName] = ModelClass;
        }
      });

      console.log('Loaded models:', Object.keys(this.models));
    } catch (error) {
      console.error('Error loading models:', error);
      throw error;
    }
  }

  getColumns(tableName) {
    const ModelClass = this.modelsByTable[tableName];
    if (!ModelClass) {
      console.warn(`No model found for table: ${tableName}`);
      return [];
    }
    return Object.keys(ModelClass.columns || {});
  }

  getModel(tableName) {
    return this.modelsByTable[tableName];
  }

  getModelByName(modelName) {
    return this.models[modelName];
  }

  getRelationships(tableName) {
    const ModelClass = this.modelsByTable[tableName];
    return ModelClass ? ModelClass.relationships || {} : {};
  }

  getPrimaryKey(tableName) {
    const ModelClass = this.modelsByTable[tableName];
    if (!ModelClass?.columns) return 'id';

    const primaryKeyColumn = Object.entries(ModelClass.columns).find(
      ([_, def]) => def.primaryKey
    )?.[0];

    return primaryKeyColumn || 'id';
  }
}

// Create and export a singleton instance
const modelRegistry = new ModelRegistry();
module.exports = modelRegistry;
