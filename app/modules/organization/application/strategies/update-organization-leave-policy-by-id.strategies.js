const OrganizationFactory = require('../factories/organization.factory');
const { validateOrganizationLeavePolicy } = require('../../schemas/organization.schema');
const { CONFLICT, NOT_FOUND } = require('../../../../shared/constants/status-codes.constant');

class UpdateLeavePolicyByIdUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(leaveData, leavePolicyId, userData) {
    const validatedData = validateOrganizationLeavePolicy(leaveData);    
    validatedData.org_id = userData?.org_id;
    validatedData.cf_limit = validatedData?.unuse_leave === 'forfeited' ? null : validatedData.cf_limit;

    const findleavePolicy = await this.organizationRepository.findOrganizationLeavePolicyById(Number(userData?.org_id), Number(leavePolicyId));

    if (Array.isArray(findleavePolicy) && findleavePolicy.length <= 0 ) {
      const error = new Error(`Organization Leave policy not found!`);
      error.statusCode = NOT_FOUND;
      throw error;
    }
    
    const checkDuplicateLeavePolicy = await this.organizationRepository.findDuplicateLeavePolicyByOrgIdAndLeaveTypeAndId(Number(validatedData.org_id), Number(validatedData.leave_type_id), Number(leavePolicyId), validatedData.for_emp);

    if (Array.isArray(checkDuplicateLeavePolicy) && checkDuplicateLeavePolicy.length > 0) {
      const error = new Error(`This Leave type already exist!`);
      error.statusCode = CONFLICT;
      throw error;
    }
    
    // update organization leave policy
    const savedOrganizationLeavePolicy = await this.organizationRepository.updateOrganizationLeavePolicy(validatedData, Number(leavePolicyId));

    const formObject = OrganizationFactory.toObjectLeavePolicy(savedOrganizationLeavePolicy);
    return formObject;
  }
}

module.exports = UpdateLeavePolicyByIdUseCase;