const { NOT_FOUND, CONFLICT } = require("../../../../shared/constants/status-codes.constant");

class DeleteOtUseCase {
  constructor(otRepository) {
    this.otRepository = otRepository;
  }

  async execute(userData, queryParams) {
    const date = queryParams?.date;

    // Start of the month
    const startOfMonth = new Date(new Date(date).getFullYear(), new Date(date).getMonth(), 2);

    // End of the month (using the 0th day of the next month)
    const endOfMonth = new Date(new Date(date).getFullYear(), new Date(date).getMonth() + 1, 1);

    const month = Number(date.split('-')[1]);
    const year = Number(date.split('-')[0]);

    const findOt = await this.otRepository.findOt(Number(userData?.org_id), startOfMonth, endOfMonth);

    if (Array.isArray(findOt) && findOt.length <= 0) {
      const error = new Error(`OT Not Found!`);
      error.statusCode = NOT_FOUND;
      throw error;
    }

    const findMonthlyAttendance = await this.otRepository.findMonthlyAttendance(Number(userData?.org_id), month, year);

    if (Array.isArray(findMonthlyAttendance) && findMonthlyAttendance.length > 0) {
      const error = new Error(`You can't delete OT because attendance is already approved!`);
      error.statusCode = CONFLICT;
      throw error;
    }

    const deleteOt = await this.otRepository.deleteOtData(Number(userData?.org_id), startOfMonth, endOfMonth);

    if (deleteOt.count > 0) {
      return 'Delete Ot successfully!';
    }

  }
}

module.exports = DeleteOtUseCase