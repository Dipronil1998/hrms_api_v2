// const LoanFactory = require('../factories/loan.factory');
// const Loan = require('../../entities/loan.entity');
// const { validateLoan } = require('../../schemas/loan.schema');

class GetAllLoanStrategies {
  constructor(loanRepository) {
    this.loanRepository = loanRepository;
  }

  async execute(orgId, page, limit) {
    const loan = await this.loanRepository.list(orgId, page, limit);
    // const formObject = LoanFactory.toObject(loan);

    return loan;
  }
}

module.exports = GetAllLoanStrategies;
