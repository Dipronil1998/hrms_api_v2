const { FOUND } = require("../../../../shared/constants/status-codes.constant");
const moment = require('moment');
class DeleteApproveAttendanceUseCase {
  constructor(attendanceRepository) {
    this.attendanceRepository = attendanceRepository;
  }

  async execute(userData, queryParams) {
    const date = queryParams?.date;

    // Start of the month
    const startOfMonth = new Date(new Date(date).getFullYear(), new Date(date).getMonth(), 2);

    // End of the month (using the 0th day of the next month)
    const endOfMonth = new Date(new Date(date).getFullYear(), new Date(date).getMonth() + 1, 1);

    const month = Number((endOfMonth.toISOString().split('T')[0]).split('-')[1]);
    const year = Number((endOfMonth.toISOString().split('T')[0]).split('-')[0]);

    const findSalary = await this.attendanceRepository.findSalary(Number(userData?.org_id), month, year);

    if (Array.isArray(findSalary) && findSalary.length > 0) {
      const error = new Error(`You can't delete approve attendance month of ${moment().month(month - 1).format('MMMM')} and year ${year}`);
      error.statusCode = FOUND;
      throw error;
    }

    const deleteApproveAttendance = await this.attendanceRepository.deleteApproveAttendance(Number(userData?.org_id), month, year);
    if (deleteApproveAttendance.count > 0) {
      const deleteAttendance = await this.attendanceRepository.deleteAttendance(Number(userData?.org_id), startOfMonth, endOfMonth);
      if (deleteAttendance.count > 0) {
        return 'Delete Attendance successfully!';
      }
    }
  }
}

module.exports = DeleteApproveAttendanceUseCase;