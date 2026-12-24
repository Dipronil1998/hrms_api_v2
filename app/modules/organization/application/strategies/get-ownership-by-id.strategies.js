const OwnershipFactory = require('../factories/ownership.factory');

class GetOwnershipByIdUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(ownerId, userData) {
    const getOwnership = await this.organizationRepository.findOwnershipByOwnerId(ownerId, userData?.org_id);

    if (!getOwnership) {
      throw new Error('Ownership info not found');
    }

    const formObject = OwnershipFactory.toArrayObjectById(getOwnership);

    return formObject;
  }
}

module.exports = GetOwnershipByIdUseCase;
