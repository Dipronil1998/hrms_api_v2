const { CONFLICT } = require('../../../../shared/constants/status-codes.constant');
const {validateApplyLeave } = require('../../schemas/leave.schema');
class ApplyLeaveUseCase {
  constructor(employeePortalRepository) {
    this.employeePortalRepository = employeePortalRepository
  }

  async execute(applyLeaveData, userData) {
    const validatedData = validateApplyLeave(applyLeaveData);
    validatedData.start_date = new Date(validatedData.start_date);
    validatedData.end_date = new Date(validatedData.end_date);
    validatedData.employee_id = Number(userData?.employee_id);
    validatedData.org_id = Number(userData?.org_id);
    validatedData.status = "pending";
    validatedData.approved_by = null;
    validatedData.leave_days = Math.round((validatedData.end_date.getTime() - validatedData.start_date.getTime()) / (1000 * 60 * 60 * 24) + 1);
    validatedData.for_emp = userData?.employee_type

    const checkDuplicateLeave = await this.employeePortalRepository.findDuplicateApplyLeave(validatedData.org_id, validatedData.employee_id, validatedData.for_emp, validatedData.start_date, validatedData.end_date);

    if (Array.isArray(checkDuplicateLeave) && checkDuplicateLeave.length > 0) {
      const error = new Error("You can't apply duplicate leave !'");
      error.statusCode = CONFLICT;
      throw error;
    }
    
    // create apply leave
    const applyLeave = await this.employeePortalRepository.createApplyLeave(validatedData);

    return applyLeave
  }
}

module.exports = ApplyLeaveUseCase;