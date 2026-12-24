
class GetOneLWFUseCase {
    constructor(adminRepository) {
      this.adminRepository = adminRepository;
    }
  
    async execute(esiId) {
      const findLwf = await this.adminRepository.getOneESI(esiId);
      return findLwf;
    }
  }
  
  module.exports = GetOneLWFUseCase;
  