const { OK } = require('../../../shared/constants/status-codes.constant');
const { successResponse } = require('../../../shared/handler/response.handler');

class StateController {
  constructor({ stateService }) {
    this.stateService = stateService;
  }

  async getAllState(req, res, next) {
    try {
      const states = await this.stateService.getAllState();
      return successResponse(res, OK, states);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = StateController;
