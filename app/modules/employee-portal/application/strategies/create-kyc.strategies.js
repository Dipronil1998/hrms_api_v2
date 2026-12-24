class CreateKycUseCase {
    constructor(employeePortalRepository) {
      this.employeePortalRepository = employeePortalRepository
    }
  
    async execute(payload, employeeId) {
      const user = await this.employeePortalRepository.createKyc(payload, employeeId);
      return user
    }
  }
  
  module.exports = CreateKycUseCase