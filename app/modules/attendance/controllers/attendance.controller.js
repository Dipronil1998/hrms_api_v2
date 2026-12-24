const { OK, BAD_REQUEST, NOT_FOUND, CREATED } = require("../../../shared/constants/status-codes.constant");
const { successResponse } = require("../../../shared/handler/response.handler");
const fs = require('fs');

class AttendanceController {
  constructor({ attendanceService }) {
    this.attendanceService = attendanceService
  }

  async exportAttendance(req, res, next) {
    try {
      const exportAttendance = await this.attendanceService.exportAttendance(req?.user, req?.query);
      return successResponse(res, OK, exportAttendance);
    } catch (error) {
      next(error);
    }
  }

  async createApproveAttendance(req, res, next) {
    try {
      const createApproveAttendance = await this.attendanceService.createApproveAttendance(req?.user, req.body);
      if(createApproveAttendance){
        return successResponse(res, CREATED, 'Approved attendance successfully!');
      } else {
        return successResponse(res, CREATED, 'Attendance already approved!');
      }
    } catch (error) {
      next(error);
    }
  }

  async getApproveAttendance(req, res, next) {
    try {
      const approveAttendance = await this.attendanceService.getApproveAttendance(req?.user, req?.query);
      return successResponse(res, OK, approveAttendance);
    } catch (error) {
      next(error);
    }
  }

  async importAttendance(req, res, next){
    try {
      const file = req.file;
      const importXlCheck = await this.attendanceService.importAttendance(req.body,file, req?.user);
      console.log("importXlCheck = ", importXlCheck);
      
      await fs.unlinkSync(req.file.path);
      if(importXlCheck.errors.length > 0){
        return successResponse(res, BAD_REQUEST, importXlCheck.errors);
      }

      if(importXlCheck.message){
        return successResponse(res, OK, importXlCheck.message);
      }
    } catch (error) {
      next(error)
    }
  }

  async attendanceSummery (req, res, next){
    try {
      const attendanceSummery = await this.attendanceService.attendanceSummery(req?.user, req?.query);
      return successResponse(res, OK, attendanceSummery);
    } catch (error) {
      next(error)
    }
  }

  async manualAttendance(req, res, next) {
    try {
      const manualAttendance = await this.attendanceService.manualAttendance(req?.user, req?.query);
      return successResponse(res, manualAttendance ? CREATED : BAD_REQUEST, manualAttendance? 'create attendance successfully!' : 'Something went wrong');
    } catch (error) {
      next(error);
    }
  }

  async deleteApproveAttendance(req, res, next) {
    try {
      const deleteApproveAttendance = await this.attendanceService.deleteApproveAttendance(req?.user, req?.query);
      return successResponse(res, OK, deleteApproveAttendance);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AttendanceController;