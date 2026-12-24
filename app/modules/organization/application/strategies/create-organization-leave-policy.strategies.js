const OrganizationFactory = require('../factories/organization.factory');
const { validateOrganizationLeavePolicy } = require('../../schemas/organization.schema');
const { CONFLICT } = require('../../../../shared/constants/status-codes.constant');

class CreateLeavePolicyUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(leaveData, userData) {
    const validatedData = validateOrganizationLeavePolicy(leaveData);    
    validatedData.org_id = userData?.org_id;
    validatedData.cf_limit = validatedData?.unuse_leave === 'forfeited' ? null : validatedData.cf_limit;    

    const checkDuplicateLeavePolicy = await this.organizationRepository.findDuplicateLeavePolicyByOrgIdAndLeaveType(Number(validatedData.org_id), Number(validatedData.leave_type_id), validatedData.for_emp);

    if (Array.isArray(checkDuplicateLeavePolicy) && checkDuplicateLeavePolicy.length > 0) {
      const error = new Error(`This Leave type already exist!`);
      error.statusCode = CONFLICT;
      throw error;
    }
    
    // create organization leave policy
    const savedOrganizationLeavePolicy = await this.organizationRepository.createOrganizationLeavePolicy(validatedData);

    const formObject = OrganizationFactory.toObjectLeavePolicy(savedOrganizationLeavePolicy);
    return formObject;
  }
}

module.exports = CreateLeavePolicyUseCase;