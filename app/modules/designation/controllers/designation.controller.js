const { CREATED, OK } = require('../../../shared/constants/status-codes.constant');
const { successResponse } = require('../../../shared/handler/response.handler');

class DesignationController {
  constructor({ designationService }) {
    this.designationService = designationService;
  }

  async createDesignation(req, res, next) {
    try {
      const Designation = await this.designationService.createDesignation({...req.body, orgId: req.user.org_id});
      return successResponse(res, CREATED, Designation);
    } catch (error) {
      next(error);
    }
  }

  async getAllDesignation(req, res, next) {
    try {
      const designations = await this.designationService.getAllDesignation({orgId: req?.user?.org_id, queryParams: req?.query});
      return successResponse(res, OK, designations);
    } catch (error) {
      next(error);
    }
  }

  async getOneDesignation(req, res, next) {
    try {
      const designation = await this.designationService.getOneDesignation(req?.params?.designationId, req?.user?.org_id);
      return successResponse(res, OK, designation);
    } catch (error) {
      next(error);
    }
  }

  async deleteOneDesignation(req, res, next) {
    try {
      await this.designationService.deleteOneDesignation(req?.params?.designationId, req?.user?.org_id);
      return successResponse(res, OK, 'Designation deleted Successfully !');
    } catch (error) {
      next(error);
    }
  }

  async updateDesignation(req, res, next) {
    try {
      const designationId = req?.params?.designationId;
      await this.designationService.updateDesignation(req.body, designationId, req?.user?.org_id);
      return successResponse(res, OK, 'Designation updated Successfully !');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = DesignationController;
