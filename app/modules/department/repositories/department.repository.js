const { logger } = require('../../../infrastructure/logging/logger');

class DepartmentRepository {
  constructor({ databasePg,prisma }) {
    this.db = databasePg.getDbContext();
    this.prisma = prisma;
  }

  async create(departmentData) {
    try {
      const department = await this.db.create('departments', departmentData);
      return department;
    } catch (error) {
      logger.error('Failed to create Department', {
        error: error.message || error.error,
        departmentData,
      });
      throw error;
    }
  }

  async checkName(deptName, orgId, deptId = null) {
    const department = await prisma.departments.findFirst({
      where: {
        dept_name: {
          equals: deptName,
          mode: 'insensitive',
        },
        org_id: orgId,
        ...(deptId && { NOT: { dept_id: Number(deptId) } }), 
      },
    });
  
    return !department;
  }

  async findById(orgId, deptId) {
    try {
      const department = await this.db.findOne('departments', {
        where: { org_id: orgId, dept_id: deptId },
      });

      return department;
    } catch (error) {
      logger.error('Failed to find Department by ID', {
        error: error.message || error.error,
      });
      throw error;
    }
  }

  async findAll(orgId, queryParams) {
    try {
      const departments = await this.db.findAndCountAll('departments', {
        where: { org_id: orgId },
        order: [["dept_id","desc"]],
        page: queryParams?.page || 1,
        pageSize: queryParams?.pageSize || 50
      });
      return departments;
    } catch (error) {
      logger.error('Failed to retrieve Departments', { error: error.message || error.error });
      throw error;
    }
  }

  async delete(orgId, deptId) {
    try {
      const department = await this.db.destroy('departments', {
        where: { org_id: orgId, dept_id: deptId },
      });

      return department;
    } catch (error) {
      logger.error('Failed to find Department by ID', {
        error: error.message || error.error,
      });
      throw error;
    }
  }

  async update(departmentData, orgId, deptId) {
    try {
      const department = await this.db.update('departments', departmentData, {
        where: { org_id: orgId, dept_id: deptId },
      });
      return department;
    } catch (error) {
      logger.error('Failed to fetch department', { error: error.message });
      throw error;
    }
  }

  async findDepartmentIsUsed(orgId, deptId) {
    return await this.prisma.designations.findMany({
      where: {
        org_id: Number(orgId),
        dept_id: Number(deptId)
      }
    })
  }

  async findAllActive(orgId, queryParams) {
    try {
      const departments = await this.db.findAndCountAll('departments', {
        where: { org_id: orgId, status: true },
        order: [["dept_id","desc"]],
        page: queryParams?.page || 1,
        pageSize: queryParams?.pageSize || 50
      });
      return departments;
    } catch (error) {
      logger.error('Failed to retrieve Departments', { error: error.message || error.error });
      throw error;
    }
  }
}

module.exports = DepartmentRepository;
