const PtaxFactory = require('../factories/ptax.factory');
const { validateCreatePtax } = require('../../schemas/ptax.schema');

class UpdatePtaxByIdUseCase {
  constructor(ptaxRepository) {
    this.ptaxRepository = ptaxRepository;
  }

  async execute(ptaxData, ptaxId) {
    // Request validation
    const validatedData = validateCreatePtax(ptaxData); // Will throw an error if validation fails

    // Update Ptax
    const updatePtax = await this.ptaxRepository.updatePtax(validatedData, ptaxId);

    const formObject = PtaxFactory.toObject(updatePtax);
    return formObject;
  }
}

module.exports = UpdatePtaxByIdUseCase;
