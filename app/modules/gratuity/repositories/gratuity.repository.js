const { logger } = require('../../../infrastructure/logging/logger');

class GratuityRepository {
  constructor({ databasePg }) {
    this.db = databasePg.getDbContext();
  }

  async create(gratuityData) {
    try {
      return await this.db.create('gratuities', gratuityData);
    } catch (error) {
      logger.error('Failed to create gratuity', {
        error: error.message || error.error,
        gratuityData,
      });
      throw error;
    }
  }

  async update(gratuitydata) {
    try {
      return await this.db.update('gratuities', gratuitydata, {
        where: { org_id: gratuitydata?.org_id },
      });
    } catch (error) {
      logger.error('Failed to update gratuity', {
        error: error.message || error.error,
        gratuitydata,
      });
      throw error;
    }
  }

  async findOne(orgId) {
    try {
      const gratuity = await this.db.findOne('gratuities', {
        where: {
          org_id: orgId,
        },
      });
      return gratuity;
    } catch (error) {
      logger.error('Failed to fetch gratuity', {
        error: error.message,
      });
      throw error;
    }
  }
}

module.exports = GratuityRepository;
