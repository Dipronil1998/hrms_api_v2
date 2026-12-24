// const AllowanceFactory = require('../factories/allowance.factory');
const Allowance = require('../../entities/allowance.entity');
const {
  validateCreateAllowance,
  validateUpdateAllowance,
} = require('../../schemas/allowance.schema');

class CreateAllowanceStrategies {
  constructor(adminRepository) {
    this.adminRepository = adminRepository;
  }

  async execute(allowanceData) {
    const allowanceInfo = allowanceData;
    if (allowanceInfo.slug && allowanceInfo.slug !== allowanceInfo.slug) {
      const duplicateAllowance = await this.allowanceRepository.findAllowanceBySlug(
        allowanceInfo.slug
      );
      if (duplicateAllowance) {
        throw new Error('An allowance with this slug already exists.');
      }
    }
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

module.exports = CreateAllowanceStrategies;
