/* eslint-disable */
const ConnectionManager = require('./utils/connection-manager');
const CacheManager = require('./utils/cache-manager');
const QueryBuilder = require('./utils/query.builder');
const ResultFormatter = require('./utils/result-formatter');
const DbError = require('./utils/db.error');
const { logger } = require('../logging/logger');
const config = require('../services/config.service');
const RelationshipHelper = require('./utils/relationship-helper');
class Database {
  constructor() {
    this.connectionManager = new ConnectionManager(config.getDBConfig());
    this.modelRegistry = require('./models');
    // this.relationships = this.modelRegistry.getRelationships();
    this.relationshipHelper = new RelationshipHelper(this.modelRegistry);
    this.cacheManager = new CacheManager(config?.cache || {});
    this.queryBuilder = new QueryBuilder(this.relationshipHelper, this.modelRegistry);
    this.resultFormatter = new ResultFormatter(this.relationshipHelper, this.modelRegistry);
    this.hooks = {
      beforeCreate: [],
      afterCreate: [],
      beforeUpdate: [],
      afterUpdate: [],
      beforeDestroy: [],
      afterDestroy: [],
    };
  }

  getDbContext() {
    return {
      findAll: this.findAll.bind(this),
      findByPk: this.findByPk.bind(this),
      findOne: this.findOne.bind(this),
      findOrCreate: this.findOrCreate.bind(this),
      findOrUpdate: this.findOrUpdate.bind(this),
      updateOrCreate: this.updateOrCreate.bind(this),
      findAndCountAll: this.findAllWithPagination.bind(this),
      create: this.create.bind(this),
      update: this.update.bind(this),
      destroy: this.destroy.bind(this),
      bulkCreate: this.bulkCreate.bind(this),
      count: this.count.bind(this),
      max: this.max.bind(this),
      min: this.min.bind(this),
      sum: this.sum.bind(this),
      avg: this.avg.bind(this),
      increment: this.increment.bind(this),
      decrement: this.decrement.bind(this),
      upsert: this.upsert.bind(this),
      // createTrigger: this.createTrigger.bind(this),
      // dropTrigger: this.dropTrigger.bind(this),
      // createView: this.createView.bind(this),
      // dropView: this.dropView.bind(this),
      // describeTable: this.describeTable.bind(this),
      // addColumn: this.addColumn.bind(this),
      // removeColumn: this.removeColumn.bind(this),
      // alterColumn: this.alterColumn.bind(this),
      transaction: this.transaction.bind(this),
      query: this.execute.bind(this),
      // callProcedure: this.callProcedure.bind(this),
      // executeFunction: this.executeFunction.bind(this),
      close: this.close.bind(this),
      pool: this.connectionManager,
      hook: this.addHook.bind(this),
      status: this.getStatus,
      getCached: this.getCached.bind(this),
      setCached: this.setCached.bind(this),
    };
  }

  // Hook Methods
  addHook(hookType, callback) {
    if (!this.hooks[hookType]) {
      throw new DbError(`Invalid hook type: ${hookType}`, 'INVALID_HOOK');
    }
    this.hooks[hookType].push(callback);
  }

  async runHooks(hookType, data) {
    if (!this.hooks[hookType]) return data;
    return Promise.all(this.hooks[hookType].map((hook) => hook(data))).then(
      (results) => results[results.length - 1] || data
    );
  }

  // Core Query Execution
  async execute(method, ...args) {
    const client = await this.connectionManager.getConnection();
    try {
      const { text, values } = this.queryBuilder[`build${method}Query`](...args);
      const result = await client.query(text, values);
      return this.resultFormatter.formatResponse(result.rows, args[1]?.include, args[0]);
    } catch (error) {
      logger.error(`Error executing ${method}:`, error);
      throw new DbError(`Failed to execute ${method}`, 'EXECUTION_ERROR', { error });
    } finally {
      await this.connectionManager.releaseConnection(client);
    }
  }

  /**
   * Find a record or create if it doesn't exist
   * @param {string} table - Table name
   * @param {Object} where - Where conditions to find the record
   * @param {Object} defaults - Default values for creation if record not found
   * @param {Object} options - Additional options
   * @returns {Promise<[record, boolean]>} Record and whether it was created
   */
  async findOrCreate(table, where, defaults = {}, options = {}) {
    const client = await this.connectionManager.getConnection();
    try {
      await client.query('BEGIN');

      // Try to find the record
      const query = this.queryBuilder.buildSelectQuery(table, { where, limit: 1 });
      const existingRecord = await client.query(query.text, query.values);

      if (existingRecord.rows[0]) {
        await client.query('COMMIT');
        return [existingRecord.rows[0], false];
      }

      // Record not found, create it
      const createData = { ...defaults, ...where };
      const insertQuery = this.queryBuilder.buildInsertQuery(table, createData, options);
      const newRecord = await client.query(insertQuery.text, insertQuery.values);

      await client.query('COMMIT');
      return [newRecord.rows[0], true];
    } catch (error) {
      await client.query('ROLLBACK');
      throw new DbError('Failed to findOrCreate', 'FIND_OR_CREATE_ERROR', { error });
    } finally {
      await this.connectionManager.releaseConnection(client);
    }
  }

  /**
   * Increment field values
   * @param {string} table - Table name
   * @param {Object} fields - Fields and values to increment
   * @param {Object} options - Query options
   * @returns {Promise<Object>} Updated record
   */
  async increment(table, fields, options = {}) {
    const client = await this.connectionManager.getConnection();
    try {
      const updates = {};
      Object.entries(fields).forEach(([field, value]) => {
        updates[field] = { raw: `${field} + ${value}` };
      });

      const query = this.queryBuilder.buildUpdateQuery(table, updates, options);
      const result = await client.query(query.text, query.values);
      return this.resultFormatter.formatResponse(result.rows, options.include, table);
    } finally {
      await this.connectionManager.releaseConnection(client);
    }
  }

  /**
   * Decrement field values
   * @param {string} table - Table name
   * @param {Object} fields - Fields and values to decrement
   * @param {Object} options - Query options
   * @returns {Promise<Object>} Updated record
   */
  async decrement(table, fields, options = {}) {
    const client = await this.connectionManager.getConnection();
    try {
      const updates = {};
      Object.entries(fields).forEach(([field, value]) => {
        updates[field] = { raw: `${field} - ${value}` };
      });

      const query = this.queryBuilder.buildUpdateQuery(table, updates, options);
      const result = await client.query(query.text, query.values);
      return this.resultFormatter.formatResponse(result.rows, options.include, table);
    } finally {
      await this.connectionManager.releaseConnection(client);
    }
  }

  /**
   * Insert or update record based on constraint
   * @param {string} table - Table name
   * @param {Object} values - Values to insert/update
   * @param {Object} options - Options including constraint fields
   * @returns {Promise<Object>} Upserted record
   */
  async upsert(table, values, options = {}) {
    const client = await this.connectionManager.getConnection();
    try {
      const { constraint, returning = '*' } = options;
      if (!constraint?.length) {
        throw new DbError('Constraint fields are required for upsert', 'INVALID_PARAMETERS');
      }

      const query = this.queryBuilder.buildUpsertQuery(table, values, constraint, returning);
      const result = await client.query(query.text, query.values);
      return this.resultFormatter.formatResponse(result.rows, options.include, table)[0];
    } finally {
      await this.connectionManager.releaseConnection(client);
    }
  }

  /**
   * Find a record or update if it exists
   * @param {string} table - Table name
   * @param {Object} where - Where conditions
   * @param {Object} values - Values to update if found
   * @param {Object} options - Additional options
   * @returns {Promise<[record, boolean]>} Record and whether it was updated
   */
  async findOrUpdate(table, where, values, options = {}) {
    const client = await this.connectionManager.getConnection();
    try {
      await client.query('BEGIN');

      // Try to find and update the record
      const findQuery = this.queryBuilder.buildSelectQuery(table, { where, limit: 1 });
      const existingRecord = await client.query(findQuery.text, findQuery.values);

      if (existingRecord.rows[0]) {
        const updateQuery = this.queryBuilder.buildUpdateQuery(table, values, {
          ...options,
          where,
        });
        const updatedRecord = await client.query(updateQuery.text, updateQuery.values);
        await client.query('COMMIT');
        return [updatedRecord.rows[0], true];
      }

      await client.query('COMMIT');
      return [null, false];
    } catch (error) {
      await client.query('ROLLBACK');
      throw new DbError('Failed to findOrUpdate', 'FIND_OR_UPDATE_ERROR', { error });
    } finally {
      await this.connectionManager.releaseConnection(client);
    }
  }

  /**
   * Update multiple records or create if they don't exist
   * @param {string} table - Table name
   * @param {Array<Object>} records - Records to update or insert
   * @param {Object} options - Options including unique constraints
   * @returns {Promise<Array<Object>>} Updated or created records
   */
  async updateOrCreate(table, records, options = {}) {
    if (!records.length) return [];

    const client = await this.connectionManager.getConnection();
    try {
      await client.query('BEGIN');

      const results = [];
      for (const record of records) {
        const { defaults = {} } = options;
        const whereConditions = {};

        // Build where conditions from unique fields
        options.uniqueFields?.forEach((field) => {
          if (record[field]) {
            whereConditions[field] = record[field];
          }
        });

        // Try to find existing record
        const findQuery = this.queryBuilder.buildSelectQuery(table, {
          where: whereConditions,
          limit: 1,
        });
        const existing = await client.query(findQuery.text, findQuery.values);

        if (existing.rows[0]) {
          // Update existing record
          const updateQuery = this.queryBuilder.buildUpdateQuery(table, record, {
            where: whereConditions,
            returning: '*',
          });
          const updated = await client.query(updateQuery.text, updateQuery.values);
          results.push(updated.rows[0]);
        } else {
          // Create new record
          const createQuery = this.queryBuilder.buildInsertQuery(
            table,
            {
              ...defaults,
              ...record,
            },
            { returning: '*' }
          );
          const created = await client.query(createQuery.text, createQuery.values);
          results.push(created.rows[0]);
        }
      }

      await client.query('COMMIT');
      return this.resultFormatter.formatResponse(results, options.include, table);
    } catch (error) {
      await client.query('ROLLBACK');
      throw new DbError('Failed to updateOrCreate', 'UPDATE_OR_CREATE_ERROR', { error });
    } finally {
      await this.connectionManager.releaseConnection(client);
    }
  }

  // Core Database Operations
  async findAll(table, options = {}) {
    const query = this.queryBuilder.buildSelectQuery(table, options);
    const client = await this.connectionManager.getConnection();
    try {
      const result = await client.query(query.text, query.values);
      return this.resultFormatter.formatResponse(result.rows, options.include, table);
    } finally {
      await this.connectionManager.releaseConnection(client);
    }
  }

  async findOne(table, options = {}) {
    const query = this.queryBuilder.buildSelectQuery(table, { ...options, limit: 1 });

    const client = await this.connectionManager.getConnection();
    try {
      const result = await client.query(query.text, query.values);
      return this.resultFormatter.formatResponse(result.rows, options.include, table)[0];
    } finally {
      await this.connectionManager.releaseConnection(client);
    }
  }

  async findByPk(table, id, options = {}) {
    return this.findOne(table, {
      ...options,
      where: { id },
    });
  }

  async create(table, data, options = {}) {
    const processedData = await this.runHooks('beforeCreate', data);
    const query = this.queryBuilder.buildInsertQuery(table, processedData, options);
    const client = await this.connectionManager.getConnection();

    try {
      const result = await client.query(query.text, query.values);
      const formattedResult = this.resultFormatter.formatResponse(
        result.rows,
        options.include,
        table
      );
      return this.runHooks('afterCreate', formattedResult[0]);
    } finally {
      await this.connectionManager.releaseConnection(client);
    }
  }

  async update(table, data, options = {}) {
   
    
    const processedData = await this.runHooks('beforeUpdate', data);
    const query = this.queryBuilder.buildUpdateQuery(table, processedData, options);
    const client = await this.connectionManager.getConnection();

    try {
      const result = await client.query(query.text, query.values);
      const formattedResult = this.resultFormatter.formatResponse(
        result.rows,
        options.include,
        table
      );
      return this.runHooks('afterUpdate', formattedResult);
    } finally {
      await this.connectionManager.releaseConnection(client);
    }
  }

  async destroy(table, options = {}) {
    await this.runHooks('beforeDestroy', options);
    const query = this.queryBuilder.buildDeleteQuery(table, options);
    const client = await this.connectionManager.getConnection();

    try {
      const result = await client.query(query.text, query.values);
      const formattedResult = this.resultFormatter.formatResponse(
        result.rows,
        options.include,
        table
      );
      return this.runHooks('afterDestroy', formattedResult);
    } finally {
      await this.connectionManager.releaseConnection(client);
    }
  }

  async bulkCreate(table, records, options = {}) {
    const query = this.queryBuilder.buildBulkInsertQuery(table, records, options);
    const client = await this.connectionManager.getConnection();
    try {
      const result = await client.query(query.text, query.values);
      return this.resultFormatter.formatResponse(result.rows, options.include, table);
    } finally {
      await this.connectionManager.releaseConnection(client);
    }
  }

  async bulkUpdate(table, records, options = {}) {
    const queries = records.map((record) =>
      this.queryBuilder.buildUpdateQuery(table, record, options)
    );

    return this.transaction(async (client) => {
      const results = await Promise.all(
        queries.map((query) => client.query(query.text, query.values))
      );
      return results.flatMap((result) =>
        this.resultFormatter.formatResponse(result.rows, options.include, table)
      );
    });
  }

  // Pagination Helper
  async findAllWithPagination(table, options = {}) {
    const { page = 1, pageSize = 10, ...queryOptions } = options;
    const offset = (page - 1) * pageSize;
    const limit = pageSize;

    const [data, total] = await Promise.all([
      this.findAll(table, { ...queryOptions, offset, limit }),
      this.count(table, queryOptions),
    ]);

    return {
      data,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
        hasMore: page * pageSize < total,
      },
    };
  }

  // Transaction Management
  async transaction(callback) {
    const client = await this.connectionManager.getConnection();
    try {
      await client.query('BEGIN');
      const result = await callback(client);
      await client.query('COMMIT');
      return result;
    } catch (error) {
      await client.query('ROLLBACK');
      throw new DbError('Transaction failed', 'TRANSACTION_ERROR', { error });
    } finally {
      await this.connectionManager.releaseConnection(client);
    }
  }

  // Aggregation Methods
  async count(table, options = {}) {
    const query = this.queryBuilder.buildCountQuery(table, options);
    const client = await this.connectionManager.getConnection();
    try {
      const result = await client.query(query.text, query.values);
      return parseInt(result.rows[0].count, 10);
    } finally {
      await this.connectionManager.releaseConnection(client);
    }
  }

  async aggregate(table, field, aggregateFunction, options = {}) {
    const query = this.queryBuilder.buildAggregateQuery(table, field, aggregateFunction, options);
    const client = await this.connectionManager.getConnection();
    try {
      const result = await client.query(query.text, query.values);
      return result.rows[0]?.result || null;
    } finally {
      await this.connectionManager.releaseConnection(client);
    }
  }

  async max(table, field, options = {}) {
    return this.aggregate(table, field, 'MAX', options);
  }

  async min(table, field, options = {}) {
    return this.aggregate(table, field, 'MIN', options);
  }

  async sum(table, field, options = {}) {
    return this.aggregate(table, field, 'SUM', options);
  }

  async avg(table, field, options = {}) {
    return this.aggregate(table, field, 'AVG', options);
  }

  // Schema Operations
  async createTable(table, schema, options = {}) {
    const query = this.queryBuilder.buildCreateTableQuery(table, schema, options);
    const client = await this.connectionManager.getConnection();
    try {
      await client.query(query.text, query.values);
      return true;
    } finally {
      await this.connectionManager.releaseConnection(client);
    }
  }

  // Cache Management
  getCached(key) {
    return this.cacheManager.get(key);
  }

  setCached(key, value, ttl) {
    return this.cacheManager.set(key, value, ttl);
  }

  // Cleanup
  async close() {
    try {
      await this.connectionManager.end();
      this.cacheManager.flush();
      logger.info('Database connection closed successfully');
    } catch (error) {
      logger.error('Error closing database connection:', error);
      throw new DbError('Failed to close database connection', 'CLOSE_ERROR', { error });
    }
  }

  // Monitoring
  async getStatus() {
    const client = await this.connectionManager.getConnection();
    try {
      const connectionStatus = this.connectionManager.getStatus();
      const cacheStats = this.cacheManager.getStats();

      const tableStatsQuery = this.queryBuilder.buildTableStatsQuery();
      const tableStats = await client.query(tableStatsQuery.text, tableStatsQuery.values);

      return {
        connections: connectionStatus,
        cache: cacheStats,
        tables: this.resultFormatter.formatResponse(tableStats.rows),
      };
    } finally {
      await this.connectionManager.releaseConnection(client);
    }
  }
}

module.exports = Database;
