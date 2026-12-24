const OrganizationFactory = require('../factories/organization.factory');

class GetOrganizationBankUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(userData, queryParams) {
    const organizationBank = await this.organizationRepository.findOrganizationBank(
      userData?.org_id, queryParams
    );

    if (!organizationBank) {
      throw new Error('Organization Bank info not found');
    }

    const formObject = OrganizationFactory.toObjectOrgBank(organizationBank);

    return formObject;
  }
}

module.exports = GetOrganizationBankUseCase;
