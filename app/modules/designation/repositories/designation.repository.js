const { logger } = require('../../../infrastructure/logging/logger');

class DesignationRepository {
  constructor({ databasePg,prisma }) {
    this.db = databasePg.getDbContext();
    this.prisma = prisma;
  }

  async create(designationData) {
    try {
      const designation = await this.db.create('designations', designationData);
      return designation;
    } catch (error) {
      logger.error('Failed to create Designation', { error: error.message });
      throw error;
    }
  }

  async findAll(orgId, queryParams) {
    try {
      const designations = await this.db.findAndCountAll('designations', {
        where: { org_id: orgId },
        order: [["designation_id","desc"]],
        page: queryParams?.page || 1,
        pageSize: queryParams?.pageSize || 50
      });
      return designations;
    } catch (error) {
      logger.error('Failed to fetch Designation', { error: error.message });
      throw error;
    }
  }

  async findOne(designationId, orgId) {
    try {
      const designation = await this.db.findOne('designations', {
        where: { designation_id: designationId, org_id: orgId },
      });
      return designation;
    } catch (error) {
      logger.error('Failed to fetch Designation', { error: error.message });
      throw error;
    }
  }

  async delete(designationId, orgId) {
    try {
      const designation = await this.db.destroy('designations', {
        where: { designation_id: designationId, org_id: orgId },
        force: true
      });
      return designation;
    } catch (error) {
      logger.error('Failed to fetch Designation', { error: error.message });
      throw error;
    }
  }

  async update(designationData, designationId, orgId) {
    try {
      const designation = await this.db.update('designations', designationData, {
        where: { designation_id: designationId, org_id: orgId },
      });
      return designation;
    } catch (error) {
      logger.error('Failed to fetch Designation', { error: error.message });
      throw error;
    }
  }

  async checkName(desgName, orgId, dept_id, deptIddesignationId = null) {
    const designations = await prisma.designations.findFirst({
      where: {
        designation_name: {
          equals: desgName,
          mode: 'insensitive',
        },
        org_id: Number(orgId),
        dept_id: Number(dept_id),
        ...(deptIddesignationId && { NOT: { designation_id: Number(deptIddesignationId) } }), 
      },
    });
  
    return !designations;
  }

  async findDesignationIsUsed(orgId, designationId) {
    return await this.prisma.employees.findMany({
      where: {
        org_id: Number(orgId),
        designation_id: Number(designationId)
      }
    })
  }
}

module.exports = DesignationRepository;
