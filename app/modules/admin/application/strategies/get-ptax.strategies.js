const PtaxFactory = require('../factories/ptax.factory');

class GetPtaxUseCase {
  constructor(adminRepository) {
    this.adminRepository = adminRepository;
  }

  async execute(state_id) {
    console.log(state_id, "oooo");
    
    const ptax = await this.adminRepository.findPtax(state_id);

    if (Array.isArray(ptax) && ptax.length <= 0) {
      throw new Error('Ptax info not found');
    }

    const formObject = PtaxFactory.toObject(ptax);

    return formObject;
  }
}

module.exports = GetPtaxUseCase;
