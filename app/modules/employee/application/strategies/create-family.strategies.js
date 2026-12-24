const Family = require('../../entities/family.entity');
const { validateCreateFamily } = require('../../schemas/family.schema');
const FamilyFactory = require('../factories/family.factories');

class CreateEmployeeStrategies {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(familyData, file, userData, empId) {

    const validatedData = validateCreateFamily(familyData);
console.log(file,"datafile");

    if (file) {
      // validatedData.logo = file?.filename;
      validatedData.path = process.env.S3_BUCKET_URL + file?.key;
    } else {
      validatedData.path = '';
    }

    let family = new Family(validatedData);

    family = {
      ...family,
      org_id: userData.org_id,
      emp_id: Number(empId),
      employee_family_file: validatedData.path
    }

    const savedFamily = await this.employeeRepository.createFamily(family);

    const formObject = FamilyFactory.toObject(savedFamily);

    return formObject;
  }
}

module.exports = CreateEmployeeStrategies;
