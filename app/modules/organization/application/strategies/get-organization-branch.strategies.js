const OrganizationFactory = require('../factories/organization.factory');

class GetOrganizationBranchUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(userData) {
    const organizationBranch = await this.organizationRepository.findOrganizationBranch(
      userData?.org_id
    );

    if (!organizationBranch) {
      throw new Error('Organization Branch info not found');
    }

    const formObject = OrganizationFactory.toObjectOrgBranch(organizationBranch);

    return formObject;
  }
}

module.exports = GetOrganizationBranchUseCase;
