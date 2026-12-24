const OrganizationFactory = require('../factories/organization.factory');
class GetOrganizationBasicInformationUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(orgId) {
    const organization = await this.organizationRepository.findById(orgId);

    if (!organization) {
      throw new Error('Organization not found');
    }

    const formObject = OrganizationFactory.toObject(organization, false);
    return formObject;
  }
}

module.exports = GetOrganizationBasicInformationUseCase;
