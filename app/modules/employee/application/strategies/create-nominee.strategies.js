const Nominee = require('../../entities/nominee.entity');
const { validateCreateNominee } = require('../../schemas/nominee.schema');
const NomineeFactory = require('../factories/nominee.factories');

class CreateEmployeeStrategies {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(nomineeData,file,userData,empId) {
    
    const validatedData = validateCreateNominee(nomineeData);

    if (file) {
      // validatedData.logo = file?.filename;
      validatedData.path = process.env.S3_BUCKET_URL + file?.key;
    } else {
      validatedData.path = '';
    }
    
    let nominee = new Nominee(validatedData);
    
    nominee = {
      ...nominee, 
      org_id:userData.org_id,
      emp_id: Number(empId),
      employee_nominee_file: validatedData.path
    }
    
    const savedNominee = await this.employeeRepository.createNominee(nominee);

    const formObject = NomineeFactory.toObject(savedNominee);

    return formObject;
  }
}

module.exports = CreateEmployeeStrategies;
