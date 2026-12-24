const OrganizationFactory = require('../factories/organization.factory');
const { validateCreateOwnership } = require('../../schemas/organization.schema');

class UpdateOwnershipByIdUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(ownerData, ownerId, userData) {
    // Request validation
    const validatedData = validateCreateOwnership(ownerData); // Will throw an error if validation fails

    // Update organization ownership
    const updateOrganizationOwnership = await this.organizationRepository.updateOrganizationOwnership(
      validatedData,
      ownerId,
      userData?.org_id
    );

    const formObject = OrganizationFactory.toObjectOrgOwner(updateOrganizationOwnership);
    return formObject;
  }
}

module.exports = UpdateOwnershipByIdUseCase;
