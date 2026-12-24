const { NOT_FOUND } = require('../../../../shared/constants/status-codes.constant');
const OrganizationFactory = require('../factories/organization.factory');

class GetLeavePolicyByIdUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(userData, leavePolicyId) {
    
    const leavePolicy = await this.organizationRepository.findOrganizationLeavePolicyById(Number(userData?.org_id), Number(leavePolicyId));

    if (Array.isArray(leavePolicy) && leavePolicy.length === 0) {
      const error = new Error(`Organization Leave Policy info not found!`);
      error.statusCode = NOT_FOUND;
      throw error;
    }

    const formObject = OrganizationFactory.toObjectLeavePolicy(leavePolicy);

    return formObject;
  }
}

module.exports = GetLeavePolicyByIdUseCase;