const ComplienceFactory = require('../factories/complience.factory');

class CreateOrUpdateComplienceStrategies {
  constructor(organizationStatutoryRepository) {
    this.organizationStatutoryRepository = organizationStatutoryRepository;
  }

  async execute(orgId) {
    const complience = await this.organizationStatutoryRepository.findComplienceByOrgId(orgId);
    if (!complience) {
      throw new Error('Complience not found');
    }
    const toObject = ComplienceFactory.toObject(complience);
    return toObject;
  }
}

module.exports = CreateOrUpdateComplienceStrategies;
