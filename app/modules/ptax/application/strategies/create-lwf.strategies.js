const PtaxFactory = require('../factories/ptax.factory');
const { validateCreateLWF } = require('../../schemas/lwf.schema');

class CreateLWFUseCase {
  constructor(ptaxRepository) {
    this.ptaxRepository = ptaxRepository;
  }

  async execute(lwfData) {

    console.log(lwfData, "LWF body");

    // return
    // Request validation
    const validatedData = validateCreateLWF(lwfData); // Will throw an error if validation fails

    const findLwf = await this.ptaxRepository.findLwfByYearAndStateId(validatedData?.state_id);
    if (findLwf) {
      throw new Error('labour welfare funds is already create!')
    }

    // create ptax
    const savePtax = await this.ptaxRepository.createPtax(validatedData);

    const formObject = PtaxFactory.toObject(savePtax);
    return formObject;
  }
}

module.exports = CreateLWFUseCase;
