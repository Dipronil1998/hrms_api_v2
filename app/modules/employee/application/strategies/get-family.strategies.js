
const FamilyFactory = require('../factories/family.factories');

class GetEmployeeFamilyStrategies {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(empId) {
    const family = await this.employeeRepository.findByFamilyId(empId);
    if (!family) {
      throw new Error('Family not found');
    }
    
    console.log(family,"familyfamilyfamily");
    
    const formObject = FamilyFactory.toArrayObject(family);
    return formObject;
  }
}

module.exports = GetEmployeeFamilyStrategies;
