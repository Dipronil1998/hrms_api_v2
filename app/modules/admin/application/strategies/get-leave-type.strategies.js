const LeaveTypeFactory = require('../factories/leavetype.factory');

class GetLeaveTypeUseCase {
  constructor(leaveTypeRepository) {
    this.leaveTypeRepository = leaveTypeRepository;
  }

  async execute(queryParams) {
    const leaveType = await this.leaveTypeRepository.findAllLeaveType(queryParams);

    if (Array.isArray(leaveType) && leaveType.length === 0) {
      throw new Error("Leave type not found!");  
    }

    const formObject = LeaveTypeFactory.toObject(leaveType);
    return formObject;
  }

}

module.exports = GetLeaveTypeUseCase;