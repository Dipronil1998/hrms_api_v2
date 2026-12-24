
const FamilyFactory = require('../factories/family.factories');

class GetEmployeeFamilyStrategies {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(empId,id) {
    const family = await this.employeeRepository.findByFamilyByEmployeeId(empId,id);
    if (family.length === 0) {
      throw new Error('Family not found');
    }
    
    await this.employeeRepository.deleteFamily(empId,id);
    return true;
  }
}

module.exports = GetEmployeeFamilyStrategies;
