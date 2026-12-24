class GetAllLoansKycUseCase {
    constructor(employeePortalRepository) {
      this.employeePortalRepository = employeePortalRepository
    }
  
    async execute(employee_id) {
      const loans = await this.employeePortalRepository.getAllLoans(employee_id)
  
      return loans
    }
  }
  
  module.exports = GetAllLoansKycUseCase