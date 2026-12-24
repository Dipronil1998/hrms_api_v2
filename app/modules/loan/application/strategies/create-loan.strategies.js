const LoanFactory = require('../factories/loan.factory');
const Loan = require('../../entities/loan.entity');
const { validateLoan } = require('../../schemas/loan.schema');

class CreateLoanStrategies {
  constructor(loanRepository) {
    this.loanRepository = loanRepository;
  }

  async execute(loanData) {
    console.log(loanData, "l=");
    
    const validate = validateLoan(loanData);
    const loan = new Loan(validate);

    console.log(loan, "loan=");
    
    
    const savedLoan = await this.loanRepository.create(validate);
    const formObject = LoanFactory.toObject(loan);

    return formObject;
  }
}

module.exports = CreateLoanStrategies;
