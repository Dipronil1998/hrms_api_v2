/* eslint-disable */
const { Pool } = require('pg');
const DbError = require('./db.error');
const { logger } = require('../../logging/logger');

class ConnectionManager {
  constructor(config) {
    this.pool = new Pool(
      config || {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        database: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        max: parseInt(process.env.DB_MAX_CONNECTIONS, 10) || 20,
      }
    );
    this.activeConnections = new Set();

    // Handle pool errors
    this.pool.on('error', (err, _client) => {
      logger.error('Unexpected error on idle client', err);
    });
  }

  /**
   * Get a client from the pool and add query method with error handling
   */
  async getConnection() {
    try {
      const client = await this.pool.connect();

      // Wrap the query method to add error handling and logging
      const originalQuery = client.query.bind(client);
      client.query = async (text, params) => {
        try {
          logger.debug('Executing query:', { text, params });
          const start = Date.now();
          const result = await originalQuery(text, params);
          const duration = Date.now() - start;

          logger.debug('Query completed:', { text, duration, rowCount: result.rowCount });
          return result;
        } catch (error) {
          logger.error('Query error:', { text, params, error });
          throw new DbError('Database query failed', 'QUERY_ERROR', {
            error: error.message,
            query: text,
          });
        }
      };

      // Add transaction methods
      client.beginTransaction = async () => {
        await client.query('BEGIN');
      };

      client.commitTransaction = async () => {
        await client.query('COMMIT');
      };

      client.rollbackTransaction = async () => {
        await client.query('ROLLBACK');
      };

      this.activeConnections.add(client);
      return client;
    } catch (error) {
      throw new DbError('Failed to get database connection', 'CONNECTION_ERROR', { error });
    }
  }

  /**
   * Release a client back to the pool
   */
  async releaseConnection(client) {
    if (!client) return;

    try {
      this.activeConnections.delete(client);
      await client.release();
    } catch (error) {
      logger.error('Error releasing client:', error);
    }
  }

  /**
   * Execute a query with a dedicated client and release it afterward
   */
  async query(text, params) {
    const client = await this.getConnection();
    try {
      return await client.query(text, params);
    } finally {
      await this.releaseConnection(client);
    }
  }

  /**
   * Execute multiple queries in a transaction
   */
  async executeTransaction(queries) {
    const client = await this.getConnection();
    try {
      await client.beginTransaction();
      const results = [];

      for (const query of queries) {
        const result = await client.query(query.text, query.values);
        results.push(result);
      }

      await client.commitTransaction();
      return results;
    } catch (error) {
      await client.rollbackTransaction();
      throw error;
    } finally {
      await this.releaseConnection(client);
    }
  }

  /**
   * Get the current pool status
   */
  getStatus() {
    return {
      totalConnections: this.pool.totalCount,
      activeConnections: this.activeConnections.size,
      idleConnections: this.pool.idleCount,
      waitingConnections: this.pool.waitingCount,
      maxConnections: this.pool.options.max,
    };
  }

  /**
   * End the pool and all connections
   */
  async end() {
    try {
      // Release all active connections
      await Promise.all(
        Array.from(this.activeConnections).map((client) => this.releaseConnection(client))
      );

      // End the pool
      await this.pool.end();
    } catch (error) {
      throw new DbError('Failed to close pool', 'POOL_END_ERROR', { error });
    }
  }
}

module.exports = ConnectionManager;
