class DeleteEmployeeSalaryInformationUseCase {
  constructor(salaryRepository) {
    this.salaryRepository = salaryRepository;
  }

  async execute(month, year, userData) {
    const deleteGeneratedSalary = await this.salaryRepository.deleteGeneratedSalary(month, year, userData?.org_id);
    return deleteGeneratedSalary;
  }


}

module.exports = DeleteEmployeeSalaryInformationUseCase;
