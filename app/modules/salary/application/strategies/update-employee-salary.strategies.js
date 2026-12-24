const { validateUpdateSalary } = require('../../schemas/salary.schema');
const Salary = require('../../entities/salary.entity')
class UpdateEmployeeSalaryInformationUseCase {
  constructor(salaryRepository) {
    this.salaryRepository = salaryRepository;
  }

  async execute(data, userData, salaryId) {
    const validateData = await validateUpdateSalary(data);
    let salaryData = new Salary(validateData);

    if (salaryData?.no_work_for_full_month) {
      salaryData={
                "payable_days": 0,
                "ncp_days": 0,
                "basic_salary": 0,
                "payable_basic_salary": 0,
                "allowance": [],
                "ot_hour": 0,
                "ot_rate": 0,
                "ot_amount": 0,
                "labour_welfare": 0,
                "gross_salary": 0,
                "epf_wages": 0,
                "esi_wages": 0,
                "epf_amount": 0,
                "esi_amount": 0,
                "pTaxAmount": 0,
                "tds": 0,
                "loan_advance": 0,
                "total_deduction": 0,
                "payable_salary": 0,
                "bonus_amount": 0,
                "incentive_amount": 0,
                "advance_amount": 0,
                "canteen": 0,
                "epf_arrear": 0,
                "esic_arrear": 0,
                "gross_arrear": 0,
                "any_other_amt": 0,
                "any_other_deduction": 0,
                // "CTC_salary": 0,
                "ee_epf_amount": 0,
                "ee_esi_amount": 0,
                "remarks":"No work for full month"
      }
    }
   delete salaryData?.no_work_for_full_month;
    console.log(salaryData, "validateData");
    // const findSalaryById = await this.salaryRepository.findSalaryById(userData?.org_id, salaryId);
    // console.log(findSalaryById, "findSalaryById");
    // salaryData.ot_amount=findSalaryById.ot_rate*salaryData.ot_hour
    const updateGeneratedSalary = await this.salaryRepository.updateGeneratedSalary(salaryData, userData?.org_id, salaryId)

    return updateGeneratedSalary;
  }


}

module.exports = UpdateEmployeeSalaryInformationUseCase;
