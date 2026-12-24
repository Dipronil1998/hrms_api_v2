
const Statutory = require('../factories/statutory.factories');

class GetEmployeeSatutoryStrategies {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(empId) {
    const statutory = await this.employeeRepository.findByStatutoryId(empId);
    if (!statutory) {
      throw new Error('Statutory not found');
    }
    
    // const formObject = Statutory.toArrayObject(statutory);
    return statutory;
  }
}

module.exports = GetEmployeeSatutoryStrategies;
