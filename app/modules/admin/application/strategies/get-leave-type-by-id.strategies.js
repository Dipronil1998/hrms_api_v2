const LeaveTypeFactory = require('../factories/leavetype.factory');
const { NOT_FOUND } = require('../../../../shared/constants/status-codes.constant');

class GetLeaveTypeByIdUseCase {
  constructor(leaveTypeRepository) {
    this.leaveTypeRepository = leaveTypeRepository;
  }

  async execute(leaveTypeId) {
    const leaveType = await this.leaveTypeRepository.findOneLeaveTypeById(leaveTypeId);

    if (Array.isArray(leaveType) && leaveType.length === 0) {
      const error = new Error(`Leave Type info not found!`);
      error.statusCode = NOT_FOUND;
      throw error;
    }

    const formObject = LeaveTypeFactory.toObject(leaveType);

    return formObject;
  }
}

module.exports = GetLeaveTypeByIdUseCase;