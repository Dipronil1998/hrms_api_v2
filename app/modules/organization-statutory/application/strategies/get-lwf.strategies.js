const LwfFactory = require('../factories/lwf.factory');

class CreateOrUpdateLwfStrategies {
  constructor(organizationStatutoryRepository) {
    this.organizationStatutoryRepository = organizationStatutoryRepository;
  }

  async execute(orgId) {
    const lwf = await this.organizationStatutoryRepository.findOneLwfOrganization(orgId);
    if (!lwf) {
      throw new Error('LWF not found');
    }
    const toObject = LwfFactory.toObject(lwf);
    return toObject;
  }
}

module.exports = CreateOrUpdateLwfStrategies;
