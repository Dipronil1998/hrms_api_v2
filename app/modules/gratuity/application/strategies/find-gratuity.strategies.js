const GratuityFactory = require('../factories/gratuity.factory');
// const Gratuity = require('../../entities/gratuity.entity')
// const { validateCreateGratuity } = require('../../schemas/gratuity.schema')

class FindOneGratuityStrategies {
  constructor(gratuityRepository) {
    this.gratuityRepository = gratuityRepository;
  }

  async execute(orgId) {
    const Gratuity = await this.gratuityRepository.findOne(orgId);
    if (!Gratuity) {
      throw new Error('Gratuity not found');
    }
    const formObject = GratuityFactory.toObject(Gratuity);

    // Return the saved gratuity in object form
    return formObject;
  }
}

module.exports = FindOneGratuityStrategies;
