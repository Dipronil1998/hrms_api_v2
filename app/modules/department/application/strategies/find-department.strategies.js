const DepartmentFactory = require('../factories/department.factory');

class FindDesignationStrategies {
  constructor(departmentRepository) {
    this.departmentRepository = departmentRepository;
  }

  async execute(data, queryParams) {
    const findDepartments = await this.departmentRepository.findAll(data, queryParams);
    const formObject = DepartmentFactory.toArrayObject(findDepartments);

    return formObject;
  }
}

module.exports = FindDesignationStrategies;
