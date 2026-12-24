const DesignationFactory = require('../factories/designation.factory');

class GetAllDesignationStrategies {
  constructor(designationRepository) {
    this.designationRepository = designationRepository;
  }

  async execute(orgId, queryParams) {
    const designations = await this.designationRepository.findAll(orgId, queryParams);
    const toObject = DesignationFactory.toArrayObject(designations);

    return toObject;
  }
}

module.exports = GetAllDesignationStrategies;
