class ApproveEmployeeSalaryInformationUseCase {
  constructor(salaryRepository) {
    this.salaryRepository = salaryRepository;
  }

  async execute(month, year, userData) {
    const approveGeneratedSalary = await this.salaryRepository.approveGeneratedSalary(month, year, userData?.org_id);
    return approveGeneratedSalary?'Salary generated successfull':'Salary generating failed';
  }


}

module.exports = ApproveEmployeeSalaryInformationUseCase;
