const OwnershipFactory = require('../factories/ownership.factory');

class GetOrganizationBenefitUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(userData) {
    const getOwnership = await this.organizationRepository.findOrganizationBenefitByOrgId(
      userData?.org_id
    );

    if (!getOwnership) {
      throw new Error('Organization benefit info not found');
    }

    const formObject = OwnershipFactory.toOrganizationBenefitObject(getOwnership);

    return formObject;
  }
}

module.exports = GetOrganizationBenefitUseCase;
