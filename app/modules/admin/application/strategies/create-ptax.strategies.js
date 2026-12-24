const PtaxFactory = require('../factories/ptax.factory');
const { validateCreatePtax } = require('../../schemas/ptax.schema');

class CreatePtaxUseCase {
  constructor(adminRepository) {
    this.adminRepository = adminRepository;
  }

  async execute(ptaxData) {
    // Request validation
    const validatedData = validateCreatePtax(ptaxData); // Will throw an error if validation fails
    validatedData.tax_cal = JSON.stringify(validatedData.tax_cal)

    const findPtax = await this.adminRepository.findPtaxByYearAndStateId(validatedData?.year, validatedData?.state_id);
    if (findPtax) {
      throw new Error('Ptax is alreay create!')
    }
    
    // create ptax
    const savePtax = await this.adminRepository.createPtax(validatedData);

    const formObject = PtaxFactory.toObject(savePtax);
    return formObject;
  }
}

module.exports = CreatePtaxUseCase;
