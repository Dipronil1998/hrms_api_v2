const ExportAttendanceUseCase = require('../strategies/export-employee-attendance.strategies');
const ImpotAttendanceUseCase = require('../strategies/import-employee-attendance.strategies');
const SummeryAttendanceUseCase = require('../strategies/summery-attendance.strategies');
const CreateApproveAttendanceUseCase = require('../strategies/create-approve-attendance.strategies');
const GetApproveAttendanceUseCase = require('../strategies/get-approve-attendance.strategies');
const ManualAttendanceUseCase = require('../strategies/create-manual-attendance.strategies');
const DeleteApproveAttendanceUseCase = require('../strategies/delete-approve-attendance.strategies');


class AttendanceService {
  constructor({ attendanceRepository }) {
    this.exportAttendanceUseCase = new ExportAttendanceUseCase(attendanceRepository);
    this.impotAttendanceUseCase = new ImpotAttendanceUseCase(attendanceRepository);
    this.summeryAttendanceUseCase = new SummeryAttendanceUseCase(attendanceRepository);
    this.createApproveAttendanceUseCase = new CreateApproveAttendanceUseCase(attendanceRepository);
    this.getApproveAttendanceUseCase = new GetApproveAttendanceUseCase(attendanceRepository);
    this.manualAttendanceUseCase = new ManualAttendanceUseCase(attendanceRepository);
    this.deleteApproveAttendanceUseCase = new DeleteApproveAttendanceUseCase(attendanceRepository);
  }

  async exportAttendance(userData, queryParams) {
    return this.exportAttendanceUseCase.execute(userData, queryParams);
  }
  
  async importAttendance(attendanceConfig,file, userData) {
    return this.impotAttendanceUseCase.execute(attendanceConfig,file, userData);
  }

  async attendanceSummery(userData, queryParams) {
    return this.summeryAttendanceUseCase.execute(userData, queryParams);
  }

  async createApproveAttendance(userData, approveAttendanceData) {
    return this.createApproveAttendanceUseCase.execute(userData, approveAttendanceData);
  }

  async getApproveAttendance(userData, queryParams) {
    return this.getApproveAttendanceUseCase.execute(userData, queryParams);
  }

  async manualAttendance(userData, queryParams) {
    return this.manualAttendanceUseCase.execute(userData, queryParams);
  }

  async deleteApproveAttendance(userData, queryParams) {
    return this.deleteApproveAttendanceUseCase.execute(userData, queryParams);
  }

}

module.exports = AttendanceService;