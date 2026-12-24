class GetAllHolidayUseCase {
    constructor(employeePortalRepository) {
      this.employeePortalRepository = employeePortalRepository
    }
  
    async execute(employee_id) {
      const kyc = await this.employeePortalRepository.getAllKyc(employee_id)
  
      return kyc
    }
  }
  
  module.exports = GetAllHolidayUseCase