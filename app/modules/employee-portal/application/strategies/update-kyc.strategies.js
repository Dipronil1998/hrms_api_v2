
class UpdateKycUseCase {
    constructor(employeePortalRepository) {
      this.employeePortalRepository = employeePortalRepository
    }
  
    async execute(payload, employeeId, kycId) {
      const user = await this.employeePortalRepository.updateKyc(payload, employeeId, kycId)
  
      return user
    }
  }
  
  module.exports = UpdateKycUseCase