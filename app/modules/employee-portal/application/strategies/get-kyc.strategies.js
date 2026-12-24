class GetKycUseCase {
    constructor(employeePortalRepository) {
      this.employeePortalRepository = employeePortalRepository
    }
  
    async execute(employeeId, kycId) {
      const user = await this.employeePortalRepository.getKyc(employeeId, kycId)
  
      return user
    }
  }
  
  module.exports = GetKycUseCase