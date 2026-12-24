const CreateGratuityUseCase = require('../strategies/create-gratuity.strategies');
const FindOneGratuityUseCase = require('../strategies/find-gratuity.strategies');

class GratuityService {
  constructor({ gratuityRepository }) {
    this.createOrUpdateGratuityUseCase = new CreateGratuityUseCase(gratuityRepository);
    this.findOneGratuityUseCase = new FindOneGratuityUseCase(gratuityRepository);
  }

  async createOrUpdateGratuity(gratuityData) {
    return this.createOrUpdateGratuityUseCase.execute(gratuityData);
  }

  async gratuityGet(orgId) {
    return this.findOneGratuityUseCase.execute(orgId);
  }
}
module.exports = GratuityService;
