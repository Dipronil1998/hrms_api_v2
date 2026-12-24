const OwnershipFactory = require('../factories/ownership.factory');

class GetOwnerShipUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(userData, queryParams) {
    const getOwnership = await this.organizationRepository.findOwnershipByOrgId(userData?.org_id, queryParams);

    if (!getOwnership) {
      throw new Error('Ownership info not found');
    }

    const formObject = OwnershipFactory.toArrayObject(getOwnership);

    return formObject;
  }
}

module.exports = GetOwnerShipUseCase;
