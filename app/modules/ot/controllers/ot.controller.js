const { OK, CREATED, BAD_REQUEST } = require('../../../shared/constants/status-codes.constant');
const { successResponse } = require('../../../shared/handler/response.handler');
const fs = require('fs');

class OtController {
  constructor({ otService }) {
    this.otService = otService;
  }

  async exportOt(req, res, next) {
    try {
      const Ot = await this.otService.exportOt(req.user, req?.query);
      return successResponse(res, CREATED, Ot);
    } catch (error) {
      next(error);
    }
  }

  async importOt(req, res, next) {
    try {
      const ot = await this.otService.importOt(req.body, req.file, req.user);

      await fs.unlinkSync(req.file.path);
      if(ot.errors.length > 0){
        return successResponse(res, BAD_REQUEST, ot.errors);
      }

      if(ot.message){
        return successResponse(res, OK, ot.message);
      }
    } catch (error) {
      next(error);
    }
  }

  async findOts(req, res, next) {
    try {
      const Ot = await this.otService.findOt(req.user, req?.query);
      return successResponse(res, OK, Ot);
    } catch (error) {
      next(error);
    }
  }

  async createApproveOt(req, res, next) {
    try {
      const ot = await this.otService.createApproveOt(req.user, req.body);
      return successResponse(res, ot ? CREATED: BAD_REQUEST, ot ? 'Approved OT successfully!' : '');
    } catch (error) {
      next(error);
    }
  }

  async deleteOt(req, res, next) {
    try {
      const ot = await this.otService.deleteOt(req?.user, req?.query);
      return successResponse(res, OK, ot);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = OtController;
