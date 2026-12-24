class FindAllowanceMasterStrategies {
  constructor(adminRepository) {
    this.adminRepository = adminRepository;
  }

  async execute(queryParams) {
    const findAllowanceMasters = await this.adminRepository.findAllMasterAllowance(queryParams);
    return findAllowanceMasters;
  }
}

module.exports = FindAllowanceMasterStrategies;
