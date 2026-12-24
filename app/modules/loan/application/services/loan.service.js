const CreateLoanUseCase = require("../strategies/create-loan.strategies");
const GetAllLoanUseCase = require("../strategies/get-all-loan.strategies");
const GetOneLoanUseCase = require("../strategies/get-one-loan.strategies");
const UpdateLoanUseCase = require("../strategies/update-loan.strategies");

class LoanService {
    constructor({ loanRepository }) {
        this.createLoanUseCase = new CreateLoanUseCase(loanRepository);
        this.getAllLoanUseCase = new GetAllLoanUseCase(loanRepository);
        this.getOneLoanUseCase = new GetOneLoanUseCase(loanRepository);
        this.updateLoanUseCase = new UpdateLoanUseCase(loanRepository);
    }

    async createLoan(loanData) {
        return this.createLoanUseCase.execute(loanData);
      }

      async getAllLoan(orgId, page, limit) {
        return this.getAllLoanUseCase.execute(orgId, page, limit);
      }
      async getOneLoan(orgId, loanId){
        return this.getOneLoanUseCase.execute(orgId, loanId);
      }
      async updateLoan(loanData, loanId){
        return this.updateLoanUseCase.execute(loanData, loanId);
      }
}

module.exports = LoanService;
