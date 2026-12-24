const OrganizationFactory = require('../factories/organization.factory');
const { validateCreateOrganizationBank } = require('../../schemas/organization.schema');

class UpdateOrganizationBankByIdUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(bankData, bankId, userData) {
    // Request validation
    const validatedData = validateCreateOrganizationBank(bankData); // Will throw an error if validation fails

    if (validatedData.is_primary === true && validatedData?.is_force_primary === true) {
      // Find primary bank
      const findPrimaryBankAndUpdate = await this.organizationRepository.findPrimaryBankAndUpdate(userData?.org_id);
    }
    delete validatedData?.is_force_primary;
    
    if (validatedData.is_primary === true) {
      // Find primary bank
      const findPrimaryBank = await this.organizationRepository.checkBankIsPrimary(userData?.org_id, bankId);
      
      // check primary bank is exist or not
      if (Array.isArray(findPrimaryBank) && findPrimaryBank.length > 0) {
        throw new Error('You have already primary bank!');
      }
    }

    // Update organization bank
    const updateOrganizationBank = await this.organizationRepository.updateOrganizationBank(
      validatedData,
      bankId,
      userData?.org_id
    );

    const formObject = OrganizationFactory.toObjectOrgBank(updateOrganizationBank[0]);
    return formObject;
  }
}

module.exports = UpdateOrganizationBankByIdUseCase;
