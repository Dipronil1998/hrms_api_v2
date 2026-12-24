const DbError = require('./db.error');
const { logger } = require('../../logging/logger');

class ResultFormatter {
  constructor(relationshipHelper, modelRegistry) {
    this.relationshipHelper = relationshipHelper;
    this.modelRegistry = modelRegistry;
  }

  formatResponse(rows, include, table) {
    try {
      return rows;
      if (!Array.isArray(rows)) {
        throw new DbError('Input rows must be an array', 'INVALID_INPUT');
      }

      const model = this.modelRegistry.getModel(table);
      if (model) {
        return rows;
      }
      throw new DbError('Model not found', 'FORMAT_ERROR');
    } catch (error) {
      logger.error('Error in formatResponse:', error);
      throw new DbError('Failed to format response', 'FORMAT_ERROR', { error });
    }
  }
}

module.exports = ResultFormatter;
