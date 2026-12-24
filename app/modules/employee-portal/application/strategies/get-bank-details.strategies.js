class GetBankDetailsUseCase {
    constructor(employeePortalRepository) {
      this.employeePortalRepository = employeePortalRepository
    }
  
    async execute(employeeId) {
      const bank = await this.employeePortalRepository.bankDetails(employeeId)
      return bank
    }
  }
  
  module.exports = GetBankDetailsUseCase