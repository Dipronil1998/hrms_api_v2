// const PtaxFactory = require('../factories/ptax.factory');
const { validateCreateLWF } = require('../../schemas/lwf.schema');

class UpdateLWFUseCase {
  constructor(adminRepository) {
    this.adminRepository = adminRepository;
  }

  async execute(lwfData, lwfId) {
    const validatedData = validateCreateLWF(lwfData);
    const findLwf = await this.adminRepository.findLwfByYearAndStateId(validatedData?.state_id,lwfId);
    // console.log(findLwf,"findLwf");
    
    if (findLwf) {
      throw new Error('labour welfare funds is already create!')
    }

    // create ptax
    const savePtax = await this.adminRepository.updateLwf(validatedData, lwfId);

    // const formObject = PtaxFactory.toObject(savePtax);
    return savePtax;
  }
}

module.exports = UpdateLWFUseCase;
