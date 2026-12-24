// const AllowanceFactory = require('../factories/allowance.factory');
const Allowance = require('../../entities/allowance.entity');
const {
  validateCreateAllowance,
  validateUpdateAllowance,
} = require('../../schemas/allowance.schema');

class CreateAllowanceStrategies {
  constructor(allowanceRepository) {
    this.allowanceRepository = allowanceRepository;
  }

  async execute(allowanceData, orgId) {
    for (let index = 0; index < allowanceData.length; index++) {
      const allowanceElement = allowanceData[index];
      const allowanceInfo = { ...allowanceElement, orgId: orgId };

      if (allowanceInfo?.allowanceId) {
        const validate = validateUpdateAllowance(allowanceInfo);

        const allowanceDatas = new Allowance(validate);
        this.allowanceRepository.update(
          allowanceDatas,
          allowanceInfo.orgId,
          allowanceInfo.allowanceId
        );
      } else {
        const validatedData = validateCreateAllowance(allowanceInfo);
        const allowance = new Allowance(validatedData);

        this.allowanceRepository.create(allowance);
      }
    }

    return true;
  }
}

module.exports = CreateAllowanceStrategies;
