const { logger } = require('../../../infrastructure/logging/logger');

class OrganizationStatutoryRepository {
  constructor({ databasePg }) {
    this.db = databasePg.getDbContext();
  }

  async findEsiByOrgId(orgId) {
    try {
      const esiInfo = await this.db.findOne('org_esi', {
        where: {
          org_id: orgId,
        },
      });

      return esiInfo;
    } catch (error) {
      logger.error('Failed to find ESI record', {
        error: error.message || error.error,
      });
      throw error;
    }
  }

  async createEsi(esiData, orgId) {
    try {
      const esiInfo = { ...esiData, org_id: orgId };
      const esi = await this.db.create('org_esi', esiInfo);
      return esi;
    } catch (error) {
      logger.error('Failed to create ESI record', {
        error: error.message || error.error,
        esiData,
      });
      throw error;
    }
  }

  async updateEsi(esiData, orgId) {
    try {
      const esi = await this.db.update('org_esi', esiData, {
        where: { org_id: orgId },
      });
      return esi;
    } catch (error) {
      logger.error('Failed to update ESI record', {
        error: error.message || error.error,
        esiData,
      });
      throw error;
    }
  }

  async findComplienceByOrgId(orgId) {
    try {
      const complienceInfo = await this.db.findOne('complience', {
        where: {
          org_id: orgId,
        },
      });
      return complienceInfo;
    } catch (error) {
      logger.error('Failed to find Complience record', {
        error: error.message || error.error,
      });
      throw error;
    }
  }

  async createComplience(complienceData, orgId) {
    try {
      const complienceInfo = { ...complienceData, org_id: orgId };
      const complience = await this.db.create('complience', complienceInfo);
      return complience;
    } catch (error) {
      logger.error('Failed to create Complience record', {
        error: error.message || error.error,
        complienceData,
      });
      throw error;
    }
  }

  async updateComplience(complienceData, orgId) {
    try {
      const complience = await this.db.update('complience', complienceData, {
        where: { org_id: orgId },
      });
      return complience;
    } catch (error) {
      logger.error('Failed to update Complience record', {
        error: error.message || error.error,
        complienceData,
      });
      throw error;
    }
  }

  async createEpfOrganization(epfData) {
    try {
      const epf = await this.db.create('epf_organizations', epfData);
      return epf;
    } catch (error) {
      logger.error('Failed to create Organization', {
        error: error.message,
      });
      throw error;
    }
  }

  async findOneEpfOrganization(orgId) {
    try {
      const epf = await this.db.findOne('epf_organizations', { where: { org_id: orgId } });
      return epf;
    } catch (error) {
      logger.error('Failed to create Organization', {
        error: error.message,
      });
      throw error;
    }
  }

  async updateEpfOrganization(epfData, orgId) {
    try {
      const epf = await this.db.update('epf_organizations', epfData, { where: { org_id: orgId } });
      return epf;
    } catch (error) {
      logger.error('Failed to create Organization', {
        error: error.message,
      });
      throw error;
    }
  }

  async findOneLwfOrganization(orgId) {
    try {
      const lwf = await this.db.findOne('organizations', { where: { org_id: orgId } });
      return lwf;
    } catch (error) {
      logger.error('Failed to create LWF', {
        error: error.message,
      });
      throw error;
    }
  }

  async updateLwfOrganization(lwfData, orgId) {
    try {
      const lwf = await this.db.update(
        'organizations',
        { is_allow_lwf: lwfData },
        { where: { org_id: orgId } }
      );
      return lwf;
    } catch (error) {
      logger.error('Failed to create LWF', {
        error: error.message,
      });
      throw error;
    }
  }
}

module.exports = OrganizationStatutoryRepository;
