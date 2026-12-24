const AllowanceFactory = require('../factories/allowance.factory');

class GetAllowanceStrategies {
  constructor(allowanceRepository) {
    this.allowanceRepository = allowanceRepository;
  }

  async execute(orgId, allowanceId) {
    const findAllowance = await this.allowanceRepository.findById(orgId, allowanceId);
    if (!findAllowance) {
      throw new Error('Allowance not found');
    }
    const formObject = AllowanceFactory.toObject(findAllowance);
    return formObject;
  }
}

module.exports = GetAllowanceStrategies;
