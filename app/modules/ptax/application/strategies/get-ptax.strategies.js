const PtaxFactory = require('../factories/ptax.factory');

class GetPtaxUseCase {
  constructor(ptaxRepository) {
    this.ptaxRepository = ptaxRepository;
  }

  async execute() {
    const ptax = await this.ptaxRepository.findPtax();

    if (!ptax) {
      throw new Error('Ptax info not found');
    }

    const formObject = PtaxFactory.toObject(ptax);

    return formObject;
  }
}

module.exports = GetPtaxUseCase;
