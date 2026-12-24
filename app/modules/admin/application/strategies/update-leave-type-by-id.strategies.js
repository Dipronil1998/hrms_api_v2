const LeaveTypeFactory = require('../factories/leavetype.factory');
const { validateLeaveType } = require('../../schemas/leavetype.schema');
const { NOT_FOUND } = require('../../../../shared/constants/status-codes.constant');

class UpdateLeaveTypeByIdUseCase {
  constructor(leaveTypeRepository) {
    this.leaveTypeRepository = leaveTypeRepository;
  }

  async execute(leaveTypeData, leaveTypeId) {
    // Validate the input data using the leave type schema
    const validatedData = validateLeaveType(leaveTypeData);

    // find leave type by id
    const findLeaveType = await this.leaveTypeRepository.findOneLeaveTypeById(leaveTypeId);

    if (Array.isArray(findLeaveType) && findLeaveType.length <= 0) {
      const error = new Error(`Leave Type not found!`);
      error.statusCode = NOT_FOUND;
      throw error;
    }

    // Update the levae type entity to the database using the repository
    const updateLeaveType = await this.leaveTypeRepository.update(validatedData, leaveTypeId);

    const formObject = LeaveTypeFactory.toObject(updateLeaveType);
    
    return formObject;

  }

}

module.exports = UpdateLeaveTypeByIdUseCase