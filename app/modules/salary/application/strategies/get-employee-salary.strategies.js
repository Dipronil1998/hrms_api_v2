// const { validateCreateOrganizationAdminSchema } = require('../../schemas/organization.schema');

class GetEmployeeSalaryInformationUseCase {
  constructor(salaryRepository) {
    this.salaryRepository = salaryRepository;
  }

  async execute(month, year, userData, page, pageLimit, search, orderByDirection, orderByColumn, status, filter) {

    const getGeneratedSalary = await this.salaryRepository.getGeneratedSalary(month, year, userData?.org_id, page, pageLimit, search, orderByDirection, orderByColumn, status, filter)

    return getGeneratedSalary;
  }


}

module.exports = GetEmployeeSalaryInformationUseCase;
