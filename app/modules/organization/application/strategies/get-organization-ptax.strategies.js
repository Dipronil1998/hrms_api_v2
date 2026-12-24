const OrganizationFactory = require('../factories/organization.factory');

class GetOrganizationPtaxUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(userData) {
    const ptax = await this.organizationRepository.findOrganizationPtax(userData?.org_id);

    if (!ptax) {
      throw new Error('Organization Ptax info not found');
    }

    const formObject = OrganizationFactory.toObjectOrgPtax(ptax);

    return formObject;
  }
}

module.exports = GetOrganizationPtaxUseCase;
