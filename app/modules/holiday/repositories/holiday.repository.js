const { logger } = require('../../../infrastructure/logging/logger');

class HolidayRepository {
  constructor({ databasePg }) {
    this.db = databasePg.getDbContext();
  }

  async create(holidayData) {
    try {
      return await this.db.create('bank_holidays', holidayData);
    } catch (error) {
      logger.error('Failed to create Holiday', { error: error.message });
      throw error;
    }
  }

  async findAll(orgId, queryParams) {
    try {
      return await this.db.findAndCountAll('bank_holidays', {
        where: { org_id: orgId },
        order: [["holiday_id","desc"]],
        page: queryParams?.page || 1,
        pageSize: queryParams?.pageSize || 50
      });
    } catch (error) {
      logger.error('Failed to fetch holidays', { error: error.message });
      throw error;
    }
  }

  async findOne(holidayId) {
    try {
      return await this.db.findOne('bank_holidays', {
        where: { holiday_id: holidayId },
      });
    } catch (error) {
      logger.error('Failed to fetch Holiday', { error: error.message });
      throw error;
    }
  }

  async delete(holidayId, orgId) {
    try {
      return await this.db.destroy('bank_holidays', {
        where: { holiday_id: holidayId, org_id: orgId },
        force: true
      });
      
    } catch (error) {
      logger.error('Failed to fetch Holiday', { error: error.message });
      throw error;
    }
  }

  async update(holidayData, holidayId) {
    try {
      return await this.db.update('bank_holidays', holidayData, {
        where: { holiday_id: holidayId },
      });
    } catch (error) {
      logger.error('Failed to fetch Holiday', { error: error.message });
      throw error;
    }
  }
}

module.exports = HolidayRepository;
