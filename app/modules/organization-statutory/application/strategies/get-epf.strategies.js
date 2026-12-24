const EpfFactory = require('../factories/epf.factory');
// const Epf = require('../../entities/epf.entity');
// const { validateEpfMaster } = require('../../schemas/epf.schema');

class CreateOrUpdateEpfStrategies {
  constructor(organizationStatutoryRepository) {
    this.organizationStatutoryRepository = organizationStatutoryRepository;
  }

  async execute(orgId) {
    const epf = await this.organizationStatutoryRepository.findOneEpfOrganization(orgId);
    if (!epf) {
      throw new Error('epf not found');
    }
    const toObject = EpfFactory.toObject(epf);

    // Return the saved epf in object form
    return toObject;
  }
}

module.exports = CreateOrUpdateEpfStrategies;
