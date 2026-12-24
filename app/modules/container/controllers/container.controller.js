const { OK } = require('../../../shared/constants/status-codes.constant');
const { successResponse } = require('../../../shared/handler/response.handler');
const gratuity = require('../data/gratuity.json');

class ContainerController {
  async getContainer(req, res, next) {
    try {
      // return
      const gratuityData = gratuity;
      return successResponse(res, OK, gratuityData);
    } catch (error) {
      return next(error);
    }
  }
}

module.exports = ContainerController;
