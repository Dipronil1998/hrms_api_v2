const { logger } = require('../../logging/logger');
const DbError = require('./db.error');

class RelationshipHelper {
  constructor(relationships) {
    this.relationships = relationships;
    this.validTypes = ['hasOne', 'hasMany', 'belongsTo', 'manyToMany'];
  }

  /**
   * Gets relationship configuration for a given include
   * @param {string} sourceModel - Source model/table name
   * @param {Object} include - Include configuration from query
   * @returns {Object} Relationship configuration
   */
  getRelationshipConfig(sourceModel, include) {
    try {
      // If include already has relationship configuration, return it
      if (include.relationship) {
        this.validateRelationship(include);
        return include;
      }

      // Get base configuration from relationships
      const baseConfig =
        this.relationships.getRelationships(sourceModel)?.[include.model] ||
        Object.values(this.relationships.getRelationships(sourceModel) || {}).find(
          (r) => r.model === include.model && (!include.as || r.as === include.as)
        );

      if (!baseConfig) {
        throw new DbError(
          `No relationship configuration found for ${sourceModel} -> ${include.model}`,
          'RELATIONSHIP_NOT_FOUND',
          { sourceModel, include }
        );
      }

      // Merge base config with include options
      const config = {
        ...baseConfig,
        ...include,
        // Preserve original relationship type
        relationship: baseConfig.relationship,
      };

      this.validateRelationship(config);
      return config;
    } catch (error) {
      if (error instanceof DbError) throw error;
      throw new DbError('Failed to get relationship configuration', 'RELATIONSHIP_CONFIG_ERROR', {
        error,
        sourceModel,
        include,
      });
    }
  }

  /**
   * Resolves relationship configuration for a given include
   * @param {string} sourceModel - Source model/table name
   * @param {string} targetModel - Target model/table name
   * @param {Object} providedConfig - Configuration provided in the query
   * @returns {Object} Resolved relationship configuration
   */
  resolveRelationship(sourceModel, targetModel, providedConfig = {}) {
    try {
      // First try to find by model and alias
      let baseConfig = null;

      if (providedConfig.as) {
        // If alias is provided, look for relationship with matching alias
        baseConfig = Object.values(this.relationships[sourceModel] || {}).find(
          (r) => r.model === targetModel && r.as === providedConfig.as
        );
      } else {
        // Try to find by model name or key
        baseConfig =
          this.relationships[sourceModel]?.[targetModel] ||
          Object.values(this.relationships[sourceModel] || {}).find((r) => r.model === targetModel);
      }

      if (!baseConfig) {
        logger.debug(
          `No base configuration found for ${sourceModel} -> ${targetModel}, using provided config`
        );
        return providedConfig;
      }

      // Merge configurations
      const mergedConfig = {
        ...baseConfig,
        ...providedConfig,
        // Special handling for nested includes
        include: providedConfig.include
          ? providedConfig.include.map((include) =>
              this.resolveRelationship(targetModel, include.model, include)
            )
          : baseConfig.include,
      };

      this.validateRelationship(mergedConfig);
      return mergedConfig;
    } catch (error) {
      throw new DbError(
        `Failed to resolve relationship ${sourceModel} -> ${targetModel}`,
        'RELATIONSHIP_RESOLUTION_ERROR',
        { error, sourceModel, targetModel, providedConfig }
      );
    }
  }

  /**
   * Validates a relationship configuration
   * @param {Object} config - Relationship configuration to validate
   * @throws {DbError} If configuration is invalid
   */
  validateRelationship(config) {
    try {
      if (!config.relationship || !this.validTypes.includes(config.relationship)) {
        throw new DbError(
          `Invalid relationship type: ${config.relationship}`,
          'INVALID_RELATIONSHIP_TYPE',
          { validTypes: this.validTypes, provided: config.relationship }
        );
      }

      if (!config.foreignKey) {
        throw new DbError('Foreign key must be specified', 'MISSING_FOREIGN_KEY', { config });
      }

      if (config.relationship === 'manyToMany' && !config.through) {
        throw new DbError(
          'Through table must be specified for many-to-many relationships',
          'MISSING_THROUGH_TABLE',
          { config }
        );
      }
    } catch (error) {
      if (error instanceof DbError) throw error;
      throw new DbError('Relationship validation failed', 'VALIDATION_ERROR', { error, config });
    }
  }

  /**
   * Builds join conditions for a relationship
   * @param {string} mainTable - Main table name
   * @param {Object} config - Relationship configuration
   * @returns {Object} Join conditions
   */
  buildJoinConditions(mainTable, config) {
    try {
      const {
        model: joinModel,
        as,
        relationship,
        foreignKey,
        sourceKey = 'id',
        targetKey = 'id',
      } = config;

      const joinTable = typeof joinModel === 'string' ? joinModel : joinModel.tableName;
      const alias = as || joinTable;

      let onClause;
      switch (relationship) {
        case 'hasOne':
        case 'hasMany':
          onClause = `${mainTable}.${sourceKey} = ${alias}.${foreignKey}`;
          break;
        case 'belongsTo':
          onClause = `${mainTable}.${foreignKey} = ${alias}.${targetKey}`;
          break;
        case 'manyToMany': {
          const { through, otherKey } = config;
          const throughAlias = `${through}_join`;
          onClause = `${mainTable}.${sourceKey} = ${throughAlias}.${foreignKey} AND ${throughAlias}.${otherKey} = ${alias}.${targetKey}`;
          return {
            joinTable,
            alias,
            throughTable: through,
            throughAlias,
            onClause,
          };
        }
        default:
          throw new DbError(
            `Unsupported relationship type: ${relationship}`,
            'UNSUPPORTED_RELATIONSHIP',
            { config }
          );
      }

      return { joinTable, alias, onClause };
    } catch (error) {
      throw new DbError('Failed to build join conditions', 'JOIN_BUILD_ERROR', {
        error,
        mainTable,
        config,
      });
    }
  }

  /**
   * Gets the expected result type for a relationship
   * @param {Object} config - Relationship configuration
   * @returns {string} 'single' or 'array'
   */
  getResultType(config) {
    return ['hasMany', 'manyToMany'].includes(config.relationship) ? 'array' : 'single';
  }

  /**
   * Checks if a relationship exists between models
   * @param {string} sourceModel - Source model name
   * @param {string} targetModel - Target model name
   * @returns {boolean} Whether relationship exists
   */
  hasRelationship(sourceModel, targetModel) {
    return !!(
      this.relationships[sourceModel]?.[targetModel] ||
      Object.values(this.relationships[sourceModel] || {}).find((r) => r.model === targetModel)
    );
  }

  /**
   * Gets all relationships for a model
   * @param {string} model - Model name
   * @returns {Object} Map of relationships
   */
  getModelRelationships(model) {
    return this.relationships[model] || {};
  }
}

module.exports = RelationshipHelper;
