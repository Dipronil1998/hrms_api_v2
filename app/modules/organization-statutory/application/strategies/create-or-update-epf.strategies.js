// const EpfFactory = require('../factories/epf.factory');
const Epf = require('../../entities/epf.entity');
const { validateEpfMaster } = require('../../schemas/epf.schema');

class CreateOrUpdateEpfStrategies {
  constructor(organizationStatutoryRepository) {
    this.organizationStatutoryRepository = organizationStatutoryRepository;
  }

  async execute(epfOrganizationData) {
    let saved;
    const validate = validateEpfMaster(epfOrganizationData);

    const epf = new Epf(validate);
    const findEpf = await this.organizationStatutoryRepository.findOneEpfOrganization(
      epfOrganizationData?.orgId
    );
    if (findEpf) {
      await this.organizationStatutoryRepository.updateEpfOrganization(
        epf,
        epfOrganizationData?.orgId
      );
      saved = 'updated';
    } else {
      await this.organizationStatutoryRepository.createEpfOrganization(epf);
      saved = 'created';
    }

    return saved;
  }
}

module.exports = CreateOrUpdateEpfStrategies;
