// const HolidayFactory = require('../factories/holiday.factory');
// const Holiday = require('../../entities/holiday.entity');
// const { validateEpfMaster } = require('../../schemas/organization.schema');

class CreateEpfMasterStrategies {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute() {
    // const validate = validateEpfMaster(epfMasterData);
    // const holiday = new Holiday(validate);
    // const savedDesignation = await this.organizationRepository.createEpfMaster(epfMasterData);
    // const formObject = HolidayFactory.toObject(savedDesignation);
    // return 1;
  }
}

module.exports = CreateEpfMasterStrategies;
