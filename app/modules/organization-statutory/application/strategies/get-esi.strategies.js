const EsiFactory = require('../factories/esi.factory');

class CreateOrUpdateEsiStrategies {
  constructor(organizationStatutoryRepository) {
    this.organizationStatutoryRepository = organizationStatutoryRepository;
  }

  async execute(orgId) {
    const esi = await this.organizationStatutoryRepository.findEsiByOrgId(orgId);
    if (!esi) {
      throw new Error('esi not found');
    }

    const toObject = EsiFactory.toObject(esi);
    return toObject;
  }
}

module.exports = CreateOrUpdateEsiStrategies;
