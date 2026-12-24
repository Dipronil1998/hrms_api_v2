const CreateLeaveTypeUseCase = require('../strategies/create-leave-type.strategies');
const GetLeaveTypeByIdUseCase = require('../strategies/get-leave-type-by-id.strategies');
const GetLeaveTypeUseCase = require('../strategies/get-leave-type.strategies');
const UpdateLeaveTypeByIdUseCase = require('../strategies/update-leave-type-by-id.strategies');

class LeaveTypeService {
  constructor({ leaveTypeRepository }) {
    this.createLeaveTypeUseCase = new CreateLeaveTypeUseCase(leaveTypeRepository);
    this.getLeaveTypeByIdUseCase = new GetLeaveTypeByIdUseCase(leaveTypeRepository);
    this.getLeaveTypeUseCase = new GetLeaveTypeUseCase(leaveTypeRepository);
    this.updateLeaveTypeByIdUseCase = new UpdateLeaveTypeByIdUseCase(leaveTypeRepository);
  }

  async createLeaveType(leaveTypeData) {
    return this.createLeaveTypeUseCase.execute(leaveTypeData);
  }

  async getLeaveTypeById(leaveTypeId) {
    return this.getLeaveTypeByIdUseCase.execute(leaveTypeId);
  }

  async getLeaveType(queryParams) {
    return this.getLeaveTypeUseCase.execute(queryParams);
  }

  async updateLeaveTypeById(leaveTypeData, leaveTypeId) {
    return this.updateLeaveTypeByIdUseCase.execute(leaveTypeData, leaveTypeId);
  }
}

module.exports = LeaveTypeService;