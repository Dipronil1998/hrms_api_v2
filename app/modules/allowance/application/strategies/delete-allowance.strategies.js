class DeleteAllowanceStrategies {
  constructor(allowanceRepository) {
    this.allowanceRepository = allowanceRepository;
  }

  async execute(orgId, allowanceId) {
    const deleteAllowances = await this.allowanceRepository.delete(orgId, allowanceId);
    if (!deleteAllowances) {
      throw new Error('Allowance not found');
    }
    return deleteAllowances;
  }
}

module.exports = DeleteAllowanceStrategies;
