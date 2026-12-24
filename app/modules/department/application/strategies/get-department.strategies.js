const DepartmentFactory = require('../factories/department.factory');

class GetDesignationStrategies {
  constructor(departmentRepository) {
    this.departmentRepository = departmentRepository;
  }

  async execute(orgId, deptId) {
    const findDepartments = await this.departmentRepository.findById(orgId, deptId);
    if (!findDepartments) {
      throw new Error('Department not found');
    }
    const formObject = DepartmentFactory.toObject(findDepartments);
    return formObject;
  }
}

module.exports = GetDesignationStrategies;
