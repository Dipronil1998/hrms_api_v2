const { logger } = require('../../../infrastructure/logging/logger');

class PtaxRepository {
  constructor({ databasePg }) {
    this.db = databasePg.getDbContext();
  }

  async createPtax(ptaxdata) {
    try {
      const ptax = await this.db.create('ptaxs', ptaxdata);
      return ptax;
    } catch (error) {
      logger.error('Failed to create Ptax', { error: error.message || error.error, ptaxdata });
      throw error;
    }
  }

  async findPtax() {
    return this.db.findAll('ptaxs');
  }

  async findOnePtaxById(ptaxId) {
    return this.db.findOne('ptaxs', { where: { ptax_id: ptaxId } });
  }

  async updatePtax(ptaxData, ptaxId) {
    try {
      const ptax = await this.db.update('ptaxs', ptaxData, {
        where: { ptax_id: ptaxId },
      });
      return ptax;
    } catch (error) {
      logger.error('Failed to update Ptax', {
        error: error.message || error.error,
        ptaxData,
      });
      throw error;
    }
  }

  async findPtaxByYearAndStateId(year, state_id) {
    return this.db.findOne('ptaxs', { where: { year, state_id } });
  }

  async findLwfByYearAndStateId(state_id) {
    return this.db.findOne('labour_welfare_funds', { where: { state_id } });
  }

  async createPtax(lwfdata) {
    try {
      const lwf = await this.db.create('labour_welfare_funds', lwfdata);
      return lwf;
    } catch (error) {
      logger.error('Failed to create lwf', { error: error.message || error.error, lwfdata });
      throw error;
    }
  }

  async updateLwf(lwfdata, LwfId) {
    try {
      const lwf = await this.db.update('labour_welfare_funds', lwfdata, {
        where: { id: LwfId },
      });
      return lwf;
    } catch (error) {
      logger.error('Failed to update lwf', {
        error: error.message || error.error,
        lwfdata,
      });
      throw error;
    }
  }

}

module.exports = PtaxRepository;
