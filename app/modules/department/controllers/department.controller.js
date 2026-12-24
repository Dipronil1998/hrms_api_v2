const { OK, CREATED } = require('../../../shared/constants/status-codes.constant');
const { successResponse } = require('../../../shared/handler/response.handler');

class DepartmentController {
  constructor({ departmentService }) {
    this.departmentService = departmentService;
  }

  async createDepartment(req, res, next) {
    try {
      const Department = await this.departmentService.createOrUpdateDepartment({...req.body, orgId:req.user.org_id});
      return successResponse(res, CREATED, Department);
    } catch (error) {
      next(error);
    }
  }

  async findDepartments(req, res, next) {
    try {
      const Department = await this.departmentService.findDepartment(req.user.org_id, req.query);
      return successResponse(res, OK, Department);
    } catch (error) {
      next(error);
    }
  }

  async getDepartments(req, res, next) {
    try {
      const orgId = req?.user?.org_id;
      const deptId = req?.params?.deptId;
      const Department = await this.departmentService.getDepartment(orgId, deptId);
      return successResponse(res, OK, Department);
    } catch (error) {
      next(error);
    }
  }

  async deleteDepartments(req, res, next) {
    try {
      const orgId = req?.body?.orgId || 2;
      const deptId = req?.params?.deptId;
      await this.departmentService.deleteDepartment(orgId, deptId);
      return successResponse(res, OK, 'Department delete Successfully.');
    } catch (error) {
      next(error);
    }
  }

  async updateDepartments(req, res, next) {
    try {
      const orgId = req?.user?.org_id;
      const deptId = req?.params?.deptId;
      await this.departmentService.updateDepartment(req.body, orgId, deptId);
      return successResponse(res, OK, 'Department update Successfully.');
    } catch (error) {
      next(error);
    }
  }

  async getActiveDepartment(req, res, next) {
    try {
      const department = await this.departmentService.getActiveDepartment(req?.user, req.query);
      return successResponse(res, OK, department);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = DepartmentController;
