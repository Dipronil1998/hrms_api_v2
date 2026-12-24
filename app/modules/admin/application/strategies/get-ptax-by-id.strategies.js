const PtaxFactory = require('../factories/ptax.factory');

class GetPtaxByIdUseCase {
  constructor(adminRepository) {
    this.adminRepository = adminRepository;
  }

  async execute(ptaxId) {
    const ptax = await this.adminRepository.findOnePtaxById(ptaxId);

    if (!ptax) {
      throw new Error('Ptax info not found');
    }

    const formObject = PtaxFactory.toObject(ptax);

    return formObject;
  }
}

module.exports = GetPtaxByIdUseCase;
