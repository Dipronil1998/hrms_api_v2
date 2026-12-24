const OrganizationFactory = require('../factories/organization.factory');
const { validateCreateOwnership } = require('../../schemas/organization.schema');

class CreateOwnerShipUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(ownershipData, userData) {
    const validatedOwnershipData = validateCreateOwnership(ownershipData);
    validatedOwnershipData.org_id= userData?.org_id
    
    const savedOrganizationOwner = await this.organizationRepository.createOwnership(validatedOwnershipData);
    const formObject = OrganizationFactory.toObjectOrgOwner(savedOrganizationOwner);
    return formObject;
  }
}

module.exports = CreateOwnerShipUseCase;
