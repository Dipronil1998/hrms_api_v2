class GetApplyLeaveUseCase {
	constructor(employeePortalRepository) {
    this.employeePortalRepository = employeePortalRepository
  }

	async execute(userData, queryParams) {
		const applyLeave = await this.employeePortalRepository.findEmployeeAllApplyLeave(Number(userData?.org_id), Number(userData?.employee_id), queryParams);

		return applyLeave;
		
	}
}

module.exports = GetApplyLeaveUseCase;