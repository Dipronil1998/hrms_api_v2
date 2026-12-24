const { OK, CREATED } = require('../../../shared/constants/status-codes.constant');
const { successResponse } = require('../../../shared/handler/response.handler');

class GratuityController {
  constructor({ gratuityService }) {
    this.gratuityService = gratuityService;
  }

  async createGratuity(req, res, next) {
    try {
      const gratuityInfo = { ...req.body, orgId: req?.user?.org_id };

      const Gratuity = await this.gratuityService.createOrUpdateGratuity(gratuityInfo);
      return successResponse(res, CREATED, Gratuity);
    } catch (error) {
      return next(error);
    }
  }

  async getGratuity(req, res, next) {
    try {
      const orgId = req?.user?.org_id;
      const Gratuity = await this.gratuityService.gratuityGet(orgId);
      return successResponse(res, OK, Gratuity);
    } catch (error) {
      return next(error);
    }
  }
}

module.exports = GratuityController;
