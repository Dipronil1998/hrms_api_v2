const LeaveTypeFactory = require('../factories/leavetype.factory');
const { validateLeaveType } = require('../../schemas/leavetype.schema');
const { CONFLICT } = require('../../../../shared/constants/status-codes.constant');

class CreateLeaveTypeUseCase {
  constructor(leaveTypeRepository) {
    this.leaveTypeRepository = leaveTypeRepository;
  }

  async execute(leaveTypeData) {
    // Validate the input data using the leave type schema
    const validatedData = validateLeaveType(leaveTypeData);

    const checkDuplicate = await this.leaveTypeRepository.findDuplicateLeaveType(validatedData.leave_type_name);

    if (Array.isArray(checkDuplicate) && checkDuplicate.length > 0) {
      const error = new Error('Leave type already exists!');
      error.statusCode = CONFLICT;
      throw error;
    }

    // Save the levae type entity to the database using the repository
    const savedLeaveType = await this.leaveTypeRepository.create(validatedData);

    const formObject = LeaveTypeFactory.toObject(savedLeaveType);
    return formObject;
  }
}

module.exports = CreateLeaveTypeUseCase;
