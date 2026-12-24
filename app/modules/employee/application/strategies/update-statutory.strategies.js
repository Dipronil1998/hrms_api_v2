const Statutory = require('../../entities/statutory.entities');
const { validateCreateStatutory } = require('../../schemas/statutory.schema');
const StatutoryFactory = require('../factories/statutory.factories');

class UpdateStatutoryStrategies {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(statutoryData,empId, statutoryId) {
    
    // const validatedData = validateCreateStatutory(statutoryData);
    
    let statutory = new Statutory(statutoryData);
    statutory = {
      ...statutory,
      emp_id: Number(empId),
      employee_statutory_id:Number(statutoryId)
    }
    const savedStatutory = await this.employeeRepository.updateStatutory(statutory);
    const formObject = StatutoryFactory.toObject(savedStatutory);
    return formObject;
  }
}

module.exports = UpdateStatutoryStrategies;
