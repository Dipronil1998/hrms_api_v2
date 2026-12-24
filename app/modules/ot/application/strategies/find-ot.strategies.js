const { NOT_FOUND, CONFLICT } = require("../../../../shared/constants/status-codes.constant");

class FindOtUseCase {
  constructor(otRepository) {
    this.otRepository = otRepository;
  }

  async execute(userData, queryParams) {
    const date = queryParams?.date;
    // Start of the month
    const startOfMonth = new Date(new Date(date).getFullYear(), new Date(date).getMonth(), 2);

    // End of the month (using the 0th day of the next month)
    const endOfMonth = new Date(new Date(date).getFullYear(), new Date(date).getMonth() + 1, 1);

    const findOts = await this.otRepository.findAll(Number(userData.org_id), startOfMonth, endOfMonth, queryParams);

    if (Array.isArray(findOts) && findOts.length <= 0) {
      const error = new Error(`Employee OT Not Found!`);
      error.statusCode = NOT_FOUND;
      throw error;
    }

    return findOts;
  }
}

module.exports = FindOtUseCase;
