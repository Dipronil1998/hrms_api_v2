const ExitFormality = require('../../entities/exitFormality.entity');
const { validateCreateExitFormality } = require('../../schemas/exitFormality.schema');
const ExitFormalityFactory = require('../factories/exitFormality.factories');

class UpdateEmployeeExitFormalityStrategies {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(exitFormalityData, userData, empId, id) {

    const validatedData = validateCreateExitFormality(exitFormalityData);

    const getEmployeeInExitFormality = await this.employeeRepository.getEmployeeInExitFormality(empId, id);
console.log(getEmployeeInExitFormality,"getEmployeeInExitFormality");

    if (!getEmployeeInExitFormality) {
      throw new Error("An employee is not resign yet. Please check properly.");
    }

    let exitFormality = new ExitFormality(validatedData);

    exitFormality = {
      ...exitFormality,
      employee_id: Number(empId)
    }
    console.log(validatedData, "validatedData=", exitFormality);

    const savedExitFormality = await this.employeeRepository.updateExitFormality(exitFormality, id);

    const formObject = ExitFormalityFactory.toObject(savedExitFormality);

    return formObject;
  }
}

module.exports = UpdateEmployeeExitFormalityStrategies;
