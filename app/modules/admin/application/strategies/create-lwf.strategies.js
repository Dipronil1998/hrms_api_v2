// const PtaxFactory = require('../factories/ptax.factory');
const { validateCreateLWF } = require('../../schemas/lwf.schema');

class CreateLWFUseCase {
  constructor(adminRepository) {
    this.adminRepository = adminRepository;
  }

  async execute(lwfData) {
    const validatedData = validateCreateLWF(lwfData); 
    const findLwf = await this.adminRepository.findLwfByYearAndStateId(validatedData?.state_id);
    if (findLwf) {
      throw new Error('labour welfare funds is already create!')
    }
    const savePtax = await this.adminRepository.createLwf(validatedData);
    return savePtax;
  }
}

module.exports = CreateLWFUseCase;
