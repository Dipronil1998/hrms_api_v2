class GetAllHolidayUseCase {
    constructor(employeePortalRepository) {
      this.employeePortalRepository = employeePortalRepository
    }
  
    async execute(org_id) {
      const user = await this.employeePortalRepository.holidayDetails(org_id)
  
      return user
    }
  }
  
  module.exports = GetAllHolidayUseCase