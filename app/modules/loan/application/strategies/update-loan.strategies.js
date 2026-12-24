const LoanFactory = require('../factories/loan.factory');
const Loan = require('../../entities/loan.entity');
const { validateLoan } = require('../../schemas/loan.schema');

class UpdateLoanStrategies {
  constructor(loanRepository) {
    this.loanRepository = loanRepository;
  }

  async execute(loanData, loanId) {
    const validate = validateLoan(loanData);
    const loan = new Loan(validate);
    
    
    const updateLoan = await this.loanRepository.update(validate, loanId);
    const formObject = LoanFactory.toObject(loan);

    return formObject;
  }
}

module.exports = UpdateLoanStrategies;
