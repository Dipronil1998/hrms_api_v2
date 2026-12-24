class GetJobDesciptionUseCase {
    constructor(employeePortalRepository) {
      this.employeePortalRepository = employeePortalRepository
    }
  
    async execute(employeeId) {
      const user = await this.employeePortalRepository.jobDesciption(employeeId)
     
      return user
    }
  }
  
  module.exports = GetJobDesciptionUseCase