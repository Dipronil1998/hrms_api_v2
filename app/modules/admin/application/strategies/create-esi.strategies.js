// const PtaxFactory = require('../factories/ptax.factory');
const { validateCreateLWF } = require('../../schemas/lwf.schema');

class CreateESIUseCase {
  constructor(adminRepository) {
    this.adminRepository = adminRepository;
  }

  async execute(esiData) {
    
    const findEsi = await this.adminRepository.findEsiByYearAndStateId(esiData?.state_id);
    if (findEsi) {
      throw new Error('ESI is already create!')
    }
    const saveEsi = await this.adminRepository.createEsi(esiData);
    return saveEsi;
  }
}

module.exports = CreateESIUseCase;
