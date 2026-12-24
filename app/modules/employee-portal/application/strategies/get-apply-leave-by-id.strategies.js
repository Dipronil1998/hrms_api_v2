class GetApplyLeaveByIdUseCase {
  constructor(employeePortalRepository) {
    this.employeePortalRepository = employeePortalRepository
  }

  async execute(requestId, userData) {
		const applyLeave = await this.employeePortalRepository.findEmployeeApplyLeaveById(Number(requestId), Number(userData?.org_id), Number(userData?.employee_id));

		return applyLeave;
	}
}

module.exports = GetApplyLeaveByIdUseCase;