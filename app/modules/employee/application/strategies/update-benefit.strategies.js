const Benefit = require('../../entities/benefit.entity');
const { validateUpdateBenefit } = require('../../schemas/benefit.schema');
const BenefitFactory = require('../factories/benefit.factories');

class UpdateEmployeeStrategies {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(benefitData, userData, empId, benefitId, org_id) {

    const validatedData = validateUpdateBenefit(benefitData);


    let benefit = new Benefit(validatedData);

    if (benefit?.employeeAllowance && benefit?.employeeAllowance.length > 0) {
      benefit.employeeAllowance = benefit?.employeeAllowance?.map(allowance => ({
        ...allowance,
        org_id: org_id,
        employee_id: Number(empId)
      }));
    }

    // benefit.employeeWeeklyHoliday = {
    //   ...benefit.employeeWeeklyHoliday,
    //   org_id: org_id,
    //   employee_id: Number(empId)
    // }

    benefit = {
      ...benefit,
      org_id: org_id,
      emp_id: Number(empId)
    }

    const getEmpBenefit = await this.employeeRepository.getEmployeeBenefit(benefit.emp_id, benefit.org_id);

    console.log(validatedData, "validatedData==", benefit, "benefit==", getEmpBenefit);
    if (!getEmpBenefit) {
      throw new Error("An employee benefit has not yet been created.");
    }
    // return

    // if(getEmail){
    //   throw new Error("An employee with this email address already exists. Please use a different email.");
    // }

    // const getPhone = await this.employeeRepository.getEmployeeInfoByPhone(userData.org_id, employee.phone);

    // if(getPhone){
    //   throw new Error("An employee with this phone address already exists. Please use a different phone.");
    // }

    const savedBenefit = await this.employeeRepository.updateBenefit(benefit, benefitId);

    const formObject = BenefitFactory.toObject(savedBenefit);

    return formObject;
  }
}

module.exports = UpdateEmployeeStrategies;
