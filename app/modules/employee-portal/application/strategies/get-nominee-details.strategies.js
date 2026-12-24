class GetNomineeDetailsUseCase {
    constructor(employeePortalRepository) {
      this.employeePortalRepository = employeePortalRepository
    }
  
    async execute(employeeId) {
      const user = await this.employeePortalRepository.nominee(employeeId);
      return user
    }
  }
  
  module.exports = GetNomineeDetailsUseCase