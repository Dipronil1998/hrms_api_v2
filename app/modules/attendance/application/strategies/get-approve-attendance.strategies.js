const { NOT_FOUND } = require("../../../../shared/constants/status-codes.constant");

class GetApproveAttendanceUseCase {
  constructor(attendanceRepository) {
    this.attendanceRepository = attendanceRepository;
  }

  async execute(userData, queryParams) {
    
    const date = queryParams?.date;

    // End of the month (using the 0th day of the next month)
    const endOfMonth = new Date(new Date(date).getFullYear(), new Date(date).getMonth() + 1, 1);

    const month = Number((endOfMonth.toISOString().split('T')[0]).split('-')[1]);
    const year = Number((endOfMonth.toISOString().split('T')[0]).split('-')[0]);

    const ApproveAttendance = await this.attendanceRepository.findApproveAttendance(Number(userData.org_id), month, year, queryParams);
    
    if (Array.isArray(ApproveAttendance) && ApproveAttendance.length < 0) {
      const error = new Error(`Data Not Foud`);
      error.statusCode = NOT_FOUND;
      throw error;
    }
    
    return ApproveAttendance;
    
  };
}

module.exports = GetApproveAttendanceUseCase;