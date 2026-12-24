const OrganizationFactory = require('../factories/organization.factory');

class GetOrganizationBranchByIdUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(branchId, userData) {
    const organizationBranch = await this.organizationRepository.findOneOrganizationBranchById(
      branchId,
      userData?.org_id
    );

    if (!organizationBranch) {
      throw new Error('Organization Branch info not found');
    }

    const formObject = OrganizationFactory.toObjectOrgBranch(organizationBranch);

    return formObject;
  }
}

module.exports = GetOrganizationBranchByIdUseCase;
