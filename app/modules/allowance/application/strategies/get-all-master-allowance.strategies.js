class FindAllowanceMasterStrategies {
  constructor(allowanceRepository) {
    this.allowanceRepository = allowanceRepository;
  }

  async execute() {
    const findAllowanceMasters = await this.allowanceRepository.findAllMaster();

    return findAllowanceMasters;
  }
}

module.exports = FindAllowanceMasterStrategies;
