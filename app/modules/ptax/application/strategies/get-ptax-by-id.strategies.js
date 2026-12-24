const PtaxFactory = require('../factories/ptax.factory');

class GetPtaxByIdUseCase {
  constructor(ptaxRepository) {
    this.ptaxRepository = ptaxRepository;
  }

  async execute(ptaxId) {
    const ptax = await this.ptaxRepository.findOnePtaxById(ptaxId);

    if (!ptax) {
      throw new Error('Ptax info not found');
    }

    const formObject = PtaxFactory.toObject(ptax);

    return formObject;
  }
}

module.exports = GetPtaxByIdUseCase;
