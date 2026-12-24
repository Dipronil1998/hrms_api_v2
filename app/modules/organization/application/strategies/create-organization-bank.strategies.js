const OrganizationFactory = require('../factories/organization.factory');
const { validateCreateOrganizationBank } = require('../../schemas/organization.schema');

class CreateOrganizationBankUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(bankData, userData) {
    const validatedData = validateCreateOrganizationBank(bankData);
    if (validatedData.is_primary === true && validatedData?.is_force_primary === true) {
      // Find primary bank
      const findPrimaryBankAndUpdate = await this.organizationRepository.findPrimaryBankAndUpdate(userData?.org_id);
    }
    delete validatedData?.is_force_primary;

    if (validatedData.is_primary === true) {
      // Find primary bank
      const findPrimaryBank = await this.organizationRepository.findPrimaryBank(userData?.org_id);
      // check primary bank is exist or not
      if (findPrimaryBank) {
        throw new Error('You have already primary bank!');
      }
    }
    // Update request array of organization bank
    validatedData.org_id = userData?.org_id;
    // Add organization bank data
    const savedOrganizationBank = await this.organizationRepository.createOrganizationBank(validatedData);

    const formObject = OrganizationFactory.toObjectOrgBank(savedOrganizationBank);
    return formObject;
  }
}

module.exports = CreateOrganizationBankUseCase;
