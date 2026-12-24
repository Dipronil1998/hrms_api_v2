const Nominee = require('../../entities/nominee.entity');
const { validateUpdateNominee } = require('../../schemas/nominee.schema');
const FamilyFactory = require('../factories/family.factories');

class UpdateEmployeeNomineeStrategies {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(nomineeData, userData, empId, nomineeId, file) {
    const validatedData = validateUpdateNominee(nomineeData);

    let nominee = new Nominee(validatedData);
    

    nominee = {
      ...nominee,
      emp_id: Number(empId),
      org_id: userData.org_id,
      nominee_id: Number(nomineeId),
    }

    if (file) {
      // validatedData.logo = file?.filename;
      validatedData.path = process.env.S3_BUCKET_URL + file?.key;
      nominee = {
        ...nominee,
        employee_nominee_file: validatedData.path
      }
    }


    const savedFamily = await this.employeeRepository.updateNominee(nominee);

    const formObject = FamilyFactory.toObject(savedFamily);

    return formObject;
  }
}

module.exports = UpdateEmployeeNomineeStrategies;
