// const GratuityFactory = require('../factories/gratuity.factory');
const Gratuity = require('../../entities/gratuity.entity');
const { validateCreateGratuity } = require('../../schemas/gratuity.schema');

class CreateGratuityStrategies {
  constructor(gratuityRepository) {
    this.gratuityRepository = gratuityRepository;
  }

  async execute(gratuityData) {

    const validatedData = validateCreateGratuity(gratuityData);
    validatedData.coverageDate = validatedData?.coverageDate || null;

    const gratuity = new Gratuity(validatedData);

    const existingGratuityByOrg = await this.gratuityRepository.findOne(gratuity?.org_id);
    if (!existingGratuityByOrg) {
      await this.gratuityRepository.create(gratuity);
      return 'created';
    }
    await this.gratuityRepository.update(gratuity);
    return 'updated';
  }
}

module.exports = CreateGratuityStrategies;
