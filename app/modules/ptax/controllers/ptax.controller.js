const { successResponse } = require('../../../shared/handler/response.handler');
const { OK, CREATED } = require('../../../shared/constants/status-codes.constant');

class PtaxController {
  constructor({ ptaxService }) {
    this.ptaxService = ptaxService;
  }

  async createPtax(req, res, next) {
    try {
      const ptax = await this.ptaxService.createPtax(req.body);
      return successResponse(res, CREATED, ptax);
    } catch (error) {
      next(error);
    }
  }

  async listPtax(req, res, next) {
    try {
      const ptax = await this.ptaxService.getPtax(req.body);
      return successResponse(res, OK, ptax);
    } catch (error) {
      next(error);
    }
  }

  async getPtaxById(req, res, next) {
    try {
      const ptax = await this.ptaxService.getPtaxById(req.params.id);
      return successResponse(res, OK, ptax);
    } catch (error) {
      next(error);
    }
  }

  async updatePtaxById(req, res, next) {
    try {
      const ptax = await this.ptaxService.updatePtaxById(req.body, req.params.id);
      return successResponse(res, OK, ptax);
    } catch (error) {
      next(error);
    }
  }

  async createLWF(req, res, next) {
    try {
      const lwf = await this.ptaxService.createLWF(req.body);
      return successResponse(res, CREATED, lwf);
    } catch (error) {
      next(error);
    }
  }

  async updateLWF(req, res, next) {
    try {
      const id = req?.params?.id
      const lwf = await this.ptaxService.updateLWF(req.body, id);
      return successResponse(res, OK, lwf);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = PtaxController;
