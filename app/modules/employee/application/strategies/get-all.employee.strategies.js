// const EmployeeDTO = require('../factories/employee.factories');

class GetAllEmployeeStrategies {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(orgId, page, pageLimit, search, orderByDirection, orderByColumn, status, filter) {
    const employees = await this.employeeRepository.findAllEmployees(orgId, page, pageLimit, search, orderByDirection, orderByColumn, status, filter);
    
    // const formObject = EmployeeDTO.toObject(employee);
    
    let emp = {
      totalCount:employees?.count,
      pagesNumber: Math.ceil(employees?.count / pageLimit),
      data:employees?.employees
    }
    console.log(emp, "kkkk==");
    return emp;
  }
}

module.exports = GetAllEmployeeStrategies;
