

class GetOneLWFUseCase {
    constructor(adminRepository) {
      this.adminRepository = adminRepository;
    }
  
    async execute(lwfId) {
      const findLwf = await this.adminRepository.getOneLWF(lwfId);
      return findLwf;
    }
  }
  
  module.exports = GetOneLWFUseCase;
  
  