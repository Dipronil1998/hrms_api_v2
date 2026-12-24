// const PtaxFactory = require('../factories/ptax.factory');
// const { validateCreateLWF } = require('../../schemas/lwf.schema');

class UpdateESIUseCase {
  constructor(adminRepository) {
    this.adminRepository = adminRepository;
  }

  async execute(esiData, esiId) {
    // const validatedData = validateCreateLWF(lwfData);
    // const findLwf = await this.adminRepository.findLwfByYearAndStateId(validatedData?.state_id);
    // if (findLwf) {
    //   throw new Error('labour welfare funds is already create!')
    // }

    // create ptax
    const saveEsi = await this.adminRepository.updateEsi(esiData, esiId);

    // const formObject = PtaxFactory.toObject(savePtax);
    return saveEsi;
  }
}

module.exports = UpdateESIUseCase;
