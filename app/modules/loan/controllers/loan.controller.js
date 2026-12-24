const { CREATED, OK } = require('../../../shared/constants/status-codes.constant');
const { successResponse } = require('../../../shared/handler/response.handler');

class LoanController {
  constructor({ loanService }) {
    this.loanService = loanService;
  }
  async createLoan(req, res, next) {
    try {
      const loan = await this.loanService.createLoan({ ...req.body, org_id: req.user.org_id });
      return successResponse(res, CREATED, loan);
    } catch (error) {
      next(error);
    }
  }

  async getAllLoan(req, res, next) {
    try {
      const {page, limit} = req?.query
      const loan = await this.loanService.getAllLoan(req.user.org_id, page, limit);
      return successResponse(res, OK, loan);
    } catch (error) {
      next(error);
    }
  }
  async getOneLoan(req, res, next) {
    try {
      const loan = await this.loanService.getOneLoan(req.user.org_id, req?.params?.id);
      return successResponse(res, OK, loan);
    } catch (error) {
      next(error);
    }
  }

  async updateLoan(req, res, next) {
    try {
      const loan = await this.loanService.updateLoan({ ...req.body, org_id: req.user.org_id }, req?.params?.id);
      return successResponse(res, OK, loan);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = LoanController;
