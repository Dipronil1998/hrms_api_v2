class DeleteKycStrategies {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(id) {
    const kycDel = await this.employeeRepository.findKyc(id);
    if (kycDel.length === 0) {
      throw new Error('Kyc not found');
    }
    

    await this.employeeRepository.deleteKyc(id);
    return true;
  }
}

module.exports = DeleteKycStrategies;