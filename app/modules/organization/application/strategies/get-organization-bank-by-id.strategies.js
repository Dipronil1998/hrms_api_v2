const OrganizationFactory = require('../factories/organization.factory');

class GetOrganizationBankByIdUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(bankId, userData) {
    const organizationBank = await this.organizationRepository.findOneOrganizationBankById(
      bankId,
      userData?.org_id
    );

    if (!organizationBank) {
      throw new Error('Organization Bank info not found');
    }

    const formObject = OrganizationFactory.toObjectOrgBank(organizationBank);

    return formObject;
  }
}

module.exports = GetOrganizationBankByIdUseCase;
