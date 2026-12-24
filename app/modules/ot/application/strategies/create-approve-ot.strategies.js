const { CONFLICT } = require('../../../../shared/constants/status-codes.constant');
const { validateCreateApproveOt } = require('../../schemas/ot.schema');

class CreateApproveOtUseCase {
  constructor(otRepository) {
    this.otRepository = otRepository;
  }

  async execute(userData, approveOtData) {
    // Validate the input data using the department schema
    const validatedData = validateCreateApproveOt(approveOtData);

    const date = validatedData?.date;
    // Start of the month
    const startOfMonth = new Date(new Date(date).getFullYear(), new Date(date).getMonth(), 2);

    // End of the month (using the 0th day of the next month)
    const endOfMonth = new Date(new Date(date).getFullYear(), new Date(date).getMonth() + 1, 1);

    const findDuplicateApproveOt = await this.otRepository.findDuplicateApproveOt(Number(userData?.org_id), startOfMonth, endOfMonth);

    if (Array.isArray(findDuplicateApproveOt) && findDuplicateApproveOt.length > 0) {
      const error = new Error(`Your given month OT already approved!`);
      error.statusCode = CONFLICT;
      throw error;
    }
    
    const updateApproveOt = await this.otRepository.approveOt(Number(userData.org_id), startOfMonth, endOfMonth);
    if (updateApproveOt.count > 0) {
      return true;
    } else {
      return false;
    }
  }
}

module.exports = CreateApproveOtUseCase;