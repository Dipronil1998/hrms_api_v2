const Family = require('../../entities/family.entity');
const { validateUpdateFamily } = require('../../schemas/family.schema');
const FamilyFactory = require('../factories/family.factories');

class UpdateEmployeeFamilyStrategies {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(familyData,file, userData,empId,familyId) {
    
    const validatedData = validateUpdateFamily(familyData);
    if (file) {
      // validatedData.logo = file?.filename;
      validatedData.path = process.env.S3_BUCKET_URL + file?.key;
    } else {
      validatedData.path = '';
    }
    let family = new Family(validatedData);
    
    family = {
      ...family, 
      emp_id: Number(empId),
      org_id:userData.org_id,
      family_id:Number(familyId),
      employee_family_file: validatedData.path

    }
    
    
    const savedFamily = await this.employeeRepository.updateFamily(family);

    const formObject = FamilyFactory.toObject(savedFamily);

    return formObject;
  }
}

module.exports = UpdateEmployeeFamilyStrategies;
