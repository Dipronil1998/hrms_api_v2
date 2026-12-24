const Statutory = require('../../entities/statutory.entities');
const { validateCreateStatutory } = require('../../schemas/statutory.schema');
const StatutoryFactory = require('../factories/statutory.factories');

class CreateStatutoryStrategies {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(statutoryData,empId) {
    
    console.log(statutoryData, "opopopo");
    
    const validatedData = validateCreateStatutory(statutoryData);
    let statutory = new Statutory(validatedData);
    statutory = {
      ...statutory,
      emp_id: Number(empId)
    }
    const savedStatutory = await this.employeeRepository.createStatutory(statutory);
    const formObject = StatutoryFactory.toObject(savedStatutory);
    return formObject;
  }
}

module.exports = CreateStatutoryStrategies;
