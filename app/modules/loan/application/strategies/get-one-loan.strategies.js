// const LoanFactory = require('../factories/loan.factory');
// const Loan = require('../../entities/loan.entity');
// const { validateLoan } = require('../../schemas/loan.schema');

class GetOneLoanStrategies {
    constructor(loanRepository) {
      this.loanRepository = loanRepository;
    }
  
    async execute(orgId, loanId) {
      const loan = await this.loanRepository.findOne(orgId, loanId);
      // const formObject = LoanFactory.toObject(loan);
  
      return loan;
    }
  }
  
  module.exports = GetOneLoanStrategies;
  