const PtaxFactory = require('../factories/ptax.factory');
const { validateCreatePtax } = require('../../schemas/ptax.schema');

class UpdatePtaxByIdUseCase {
  constructor(adminRepository) {
    this.adminRepository = adminRepository;
  }

  async execute(ptaxData, ptaxId) {
    // Request validation
    const validatedData = validateCreatePtax(ptaxData); // Will throw an error if validation fails
    validatedData.tax_cal = JSON.stringify(validatedData.tax_cal)
    // Update Ptax
    const updatePtax = await this.adminRepository.updatePtax(validatedData, ptaxId);

    const formObject = PtaxFactory.toObject(updatePtax);
    return formObject;
  }
}

module.exports = UpdatePtaxByIdUseCase;
