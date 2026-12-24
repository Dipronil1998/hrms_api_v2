class UpdateNomineeDetailsUseCase {
    constructor(employeePortalRepository) {
      this.employeePortalRepository = employeePortalRepository
    }
  
    async execute(payload, employeeId) {
      const user = await this.employeePortalRepository.updateProfile(payload, employeeId);
      return user
    }
  }
  
  module.exports = UpdateNomineeDetailsUseCase