const ExitFormality = require('../../entities/exitFormality.entity');
const { validateCreateExitFormality } = require('../../schemas/exitFormality.schema');
const ExitFormalityFactory = require('../factories/exitFormality.factories');

class CreateEmployeeExitFormalityStrategies {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(exitFormalityData, userData, empId) {

    const validatedData = validateCreateExitFormality(exitFormalityData);

    let exitFormality = new ExitFormality(validatedData);

    exitFormality = {
      ...exitFormality,
      employee_id: Number(empId),
      org_id: Number(userData.org_id)
    }
    console.log(validatedData, "validatedData=", exitFormality);

    const savedExitFormality = await this.employeeRepository.createExitFormality(exitFormality);

    const formObject = ExitFormalityFactory.toObject(savedExitFormality);

    return formObject;
  }
}

module.exports = CreateEmployeeExitFormalityStrategies;
