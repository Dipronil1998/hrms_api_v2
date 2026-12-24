const DepartmentFactory = require('../factories/department.factory');

class GetActiveDepartmentUseCase {
  constructor(departmentRepository) {
    this.departmentRepository = departmentRepository;
  }

  async execute(userData, queryParams) {
    const findDepartments = await this.departmentRepository.findAllActive(Number(userData?.org_id), queryParams);

    if (!findDepartments) {
      throw new Error('Department not found');
    }
    const formObject = DepartmentFactory.toArrayObject(findDepartments);
    return formObject;
  }
}

module.exports = GetActiveDepartmentUseCase;