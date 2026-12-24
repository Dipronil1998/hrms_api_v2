const OrganizationFactory = require('../factories/organization.factory');

class GetLeavePolicyUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(userData, queryParams) {
    const leavePolicy = await this.organizationRepository.findOrganizationLeavePolicy(Number(userData?.org_id), queryParams);

    if (Array.isArray(leavePolicy) && leavePolicy.length === 0) {
      throw new Error('Organization Leave Policy info not found');
    }

    const formObject = OrganizationFactory.toObjectLeavePolicy(leavePolicy);

    return formObject;
  }
}

module.exports = GetLeavePolicyUseCase;