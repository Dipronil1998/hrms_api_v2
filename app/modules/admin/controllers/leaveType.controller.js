const { CREATED, OK } = require('../../../shared/constants/status-codes.constant');
const { successResponse } = require('../../../shared/handler/response.handler');

class LeaveTypeController {
  constructor({ leaveTypeService }) {
    this.leaveTypeService = leaveTypeService;
  }

  async createLeaveType(req, res, next) {
    try {
      const leaveType = await this.leaveTypeService.createLeaveType(req.body);
      return successResponse(res, CREATED, leaveType);
    } catch (error) {
      next(error);
    }
  }

  async getLeaveTypeById(req, res, next) {
    try {
      const leaveType = await this.leaveTypeService.getLeaveTypeById(req.params.id);
      return successResponse(res, OK, leaveType);
    } catch (error) {
      next(error);
    }
  }

  async getLeaveType(req, res, next) {
    try {
      const leaveType = await this.leaveTypeService.getLeaveType(req.query);
      return successResponse(res, OK, leaveType);
    } catch (error) {
      next(error);
    }
  }

  async updateLeaveTypeById(req, res, next) {
    try {
      const leaveType = await this.leaveTypeService.updateLeaveTypeById(req.body, req.params.id);
      return successResponse(res, OK, leaveType);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = LeaveTypeController;