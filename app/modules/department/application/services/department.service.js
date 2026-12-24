const CreateDepartmentUseCase = require('../strategies/create-department.strategies');
const FindDepartmentUseCase = require('../strategies/find-department.strategies');
const GetDepartmentUseCase = require('../strategies/get-department.strategies');
const DeleteDepartmentUseCase = require('../strategies/delete-department.strategies');
const UpdateDepartmentUseCase = require('../strategies/update-department.strategies');
const GetActiveDepartmentUseCase = require('../strategies/get-active-department.strategies');

class DepartmentService {
  constructor({ departmentRepository }) {
    this.createDepartmentUseCase = new CreateDepartmentUseCase(departmentRepository);
    this.findDepartmentUseCase = new FindDepartmentUseCase(departmentRepository);
    this.getDepartmentUseCase = new GetDepartmentUseCase(departmentRepository);
    this.deleteDepartmentUseCase = new DeleteDepartmentUseCase(departmentRepository);
    this.updateDepartmentUseCase = new UpdateDepartmentUseCase(departmentRepository);
    this.getActiveDepartmentUseCase = new GetActiveDepartmentUseCase(departmentRepository);
  }

  async createOrUpdateDepartment(departmentData) {
    return this.createDepartmentUseCase.execute(departmentData);
  }

  async findDepartment(orgId, queryParams) {
    return this.findDepartmentUseCase.execute(orgId, queryParams);
  }

  async getDepartment(orgId, deptId) {
    return this.getDepartmentUseCase.execute(orgId, deptId);
  }

  async deleteDepartment(orgId, deptId) {
    return this.deleteDepartmentUseCase.execute(orgId, deptId);
  }

  async updateDepartment(departmentData, orgId, deptId) {
    return this.updateDepartmentUseCase.execute(departmentData, orgId, deptId);
  }

  async getActiveDepartment(userData, queryParams) {
    return this.getActiveDepartmentUseCase.execute(userData, queryParams);
  }
}

module.exports = DepartmentService;
