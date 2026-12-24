// const { Op, where } = require('sequelize');
const { pool } = require('../../../helper/queryHelper');
const { logger } = require('../../../infrastructure/logging/logger');

class HolidayRepository {
  constructor({ databasePg }) {
    this.db = databasePg.getDbContext();
  }

  async findAll() {
    try {
      const state = await pool.query(`SELECT * FROM indian_states ORDER BY state_name ASC`);

      return state.rows;
    } catch (error) {
      logger.error('Failed to fetch states', { error: error.message });
      throw error;
    }
  }
}

module.exports = HolidayRepository;
