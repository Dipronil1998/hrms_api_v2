const { logger } = require('../../../infrastructure/logging/logger');

class AllowanceRepository {
  constructor({ databasePg }) {
    this.db = databasePg.getDbContext();
  }

  async create(allowanceData) {
    try {
      return await this.db.create('allowances', allowanceData);
    } catch (error) {
      logger.error('Failed to create Allowance', {
        error: error.message || error.error,
        allowanceData,
      });
      throw error;
    }
  }

  async findById(orgId, allowanceId) {
    try {
      return await this.db.findOne('allowances', {
        where: { org_id: orgId, allowance_id: allowanceId },
      });
    } catch (error) {
      logger.error('Failed to find Allowance by ID', {
        error: error.message || error.error,
      });
      throw error;
    }
  }

  async findAll(orgId, queryParams) {
    try {
      return await this.db.findAndCountAll('allowances', {
        where: { org_id: orgId },
        order: [["allowance_id","desc"]],
        page: queryParams?.page || 1,
        pageSize: queryParams?.pageSize || 10
      });
    } catch (error) {
      logger.error('Failed to retrieve Allowance', { error: error.message || error.error });
      throw error;
    }
  }

  async delete(orgId, allowanceId) {
    try {
      return await this.db.destroy('allowances', {
        where: { org_id: orgId, allowance_id: allowanceId },
      });
    } catch (error) {
      logger.error('Failed to find Allowance by ID', {
        error: error.message || error.error,
      });
      throw error;
    }
  }

  async update(allowanceData, orgId, allowanceId) {
    try {
      return await this.db.update('allowances', allowanceData, {
        where: { org_id: orgId, allowance_id: allowanceId },
      });
    } catch (error) {
      logger.error('Failed to fetch allowances', { error: error.message });
      throw error;
    }
  }

  async findBySlug(slug, orgId) {
    try {
      return await this.db.findOne('allowances', {
        where: { slug: slug, org_id: orgId },
      });
    } catch (error) {
      logger.error('Failed to fetch allowances', { error: error.message });
      throw error;
    }
  }

  async findAllMaster() {
    try {
      return await this.db.findAll('allowance_masters');
    } catch (error) {
      logger.error('Failed to fetch allowances', { error: error.message });
      throw error;
    }
  }

  async findAllActiveAllowance(orgId, queryParams) {
    try {
      return await this.db.findAndCountAll('allowances', {
        where: { org_id: orgId,status:true },
        order: [["allowance_id","desc"]],
        page: queryParams?.page || 1,
        pageSize: queryParams?.pageSize || 100
      });
    } catch (error) {
      logger.error('Failed to retrieve Allowance', { error: error.message || error.error });
      throw error;
    }
  }
}

module.exports = AllowanceRepository;
