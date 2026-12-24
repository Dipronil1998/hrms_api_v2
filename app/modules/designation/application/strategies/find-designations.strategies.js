const DesignationFactory = require('../factories/designation.factory');

class FindOneDesignationStrategies {
  constructor(designationRepository) {
    this.designationRepository = designationRepository;
  }

  async execute(designationId, orgId) {
    const designation = await this.designationRepository.findOne(designationId, orgId);
    if (!designation) {
      throw new Error('Designation not found');
    }
    const toObject = DesignationFactory.toObject(designation);

    return toObject;
  }
}

module.exports = FindOneDesignationStrategies;
