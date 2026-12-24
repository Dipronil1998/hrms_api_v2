class FindAllowanceMasterStrategies {
    constructor(adminRepository) {
      this.adminRepository = adminRepository;
    }
  
    async execute(allowanceId) {
      const findAllowanceMasters = await this.adminRepository.findOneMaster(allowanceId);
      return findAllowanceMasters;
    }
  }
  
  module.exports = FindAllowanceMasterStrategies;
  