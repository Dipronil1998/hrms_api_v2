const EpfMasterFactory = require('../factories/epf-master.factory');

class GetAllEpfMasterStrategies {
  constructor(epfMasterRepository) {
    this.epfMasterRepository = epfMasterRepository;
  }

  async execute() {
    const epfMasters = await this.epfMasterRepository.findAll();
    const toObject = EpfMasterFactory.toArrayObject(epfMasters);

    return toObject;
  }
}

module.exports = GetAllEpfMasterStrategies;
