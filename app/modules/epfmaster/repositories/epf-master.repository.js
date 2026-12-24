const { logger } = require('../../../infrastructure/logging/logger');

class EpfMasterRepository {
  constructor({ databasePg }) {
    this.db = databasePg.getDbContext();
  }

  async findAll() {
    try {
      return await this.db.findAll('epf_masters');
    } catch (error) {
      logger.error('Failed to create EPF master', { error: error.message });
      throw error;
    }
  }
}

module.exports = EpfMasterRepository;
