// const AllowanceFactory = require('../factories/allowance.factory');
const Allowance = require('../../entities/allowance.entity');
const {
  validateCreateAllowance,
  validateUpdateAllowance,
} = require('../../schemas/allowance.schema');

class UpdateAllowanceStrategies {
  constructor(adminRepository) {
    this.adminRepository = adminRepository;
  }

  async execute(allowanceData) {
    const allowanceInfo = allowanceData;

    if (allowanceInfo?.allowanceId) {
      const validate = validateUpdateAllowance(allowanceInfo);
      const allowanceDatas = new Allowance(validate);
      this.adminRepository.updateAllowance(
        allowanceDatas,
        allowanceInfo.allowanceId
      );
    } else {
      const validatedData = validateCreateAllowance(allowanceInfo);

      const allowance = new Allowance(validatedData);

      this.adminRepository.createAllowance(allowance);
    }
    return true;
  }
}

module.exports = UpdateAllowanceStrategies;
