
const NomineeFactory = require('../factories/nominee.factories');

class GetEmployeeNomineeStrategies {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(empId,id) {
    const nominee = await this.employeeRepository.findByNomineeByEmployeeId(empId, id);
    if (nominee.length === 0) {
      throw new Error('Nominee not found');
    }
    

    await this.employeeRepository.deleteNominee(empId,id);
    return true;
  }
}

module.exports = GetEmployeeNomineeStrategies;
