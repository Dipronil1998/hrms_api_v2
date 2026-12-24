const { OK, CREATED } = require('../../../shared/constants/status-codes.constant');
const { successResponse } = require('../../../shared/handler/response.handler');

class AllowanceController {
  constructor({ allowanceService }) {
    this.allowanceService = allowanceService;
  }

  async createAllowances(req, res, next) {
    try {
      // const orgInfo = { ...req.body, orgId: req?.user?.org_id };
      const orgId = req?.user?.org_id;
      const Allowance = await this.allowanceService.createAllowance(req.body, orgId);
      return successResponse(res, CREATED, Allowance);
    } catch (error) {
      next(error);
    }
  }

  async findAllowances(req, res, next) {
    try {
      const orgId = req?.user?.org_id;
      const Allowances = await this.allowanceService.findAllowance(orgId, req.query);
      return successResponse(res, OK, Allowances);
    } catch (error) {
      next(error);
    }
  }

  async getAllowances(req, res, next) {
    try {
      const orgId = req?.user?.org_id;
      const allowanceId = req?.params?.allowanceId;
      const Department = await this.allowanceService.getAllowance(orgId, allowanceId);
      return successResponse(res, OK, Department);
    } catch (error) {
      next(error);
    }
  }

  async deleteAllowances(req, res, next) {
    try {
      const orgId = req?.user?.org_id;
      const allowanceId = req?.params?.allowanceId;
      await this.allowanceService.deleteAllowance(orgId, allowanceId);
      return successResponse(res, OK, 'Allowance delete Successfully.');
    } catch (error) {
      next(error);
    }
  }

  async updateAllowances(req, res, next) {
    try {
      const orgId = req?.user?.org_id;
      const allowanceId = req?.params?.allowanceId;
      const orgInfo = { ...req.body, orgId: req?.user?.org_id };
      await this.allowanceService.updateAllowance(orgInfo, orgId, allowanceId);
      return successResponse(res, OK, 'Allowance update Successfully.');
    } catch (error) {
      next(error);
    }
  }

  async findAllowanceMasters(req, res, next) {
    try {
      const AllowanceMasters = await this.allowanceService.findAllowanceMaster();
      return successResponse(res, OK, AllowanceMasters);
    } catch (error) {
      next(error);
    }
  }
  
  async findAllowancesByAdmin(req, res, next) {
    try {
      const orgId = req?.params?.org_id;
      
      const Allowances = await this.allowanceService.findAllowance(orgId, req.query);
      return successResponse(res, OK, Allowances);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AllowanceController;
