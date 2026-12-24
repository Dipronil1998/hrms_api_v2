const Allowance = require('../../entities/allowance.entity');
const { validateUpdateAllowance } = require('../../schemas/allowance.schema');

class UpdateAllowanceStrategies {
  constructor(allowanceRepository) {
    this.allowanceRepository = allowanceRepository;
  }

  async execute(allowanceData, orgId, allowanceId) {
    const validate = validateUpdateAllowance(allowanceData);

    const allowanceDatas = new Allowance(validate);
    const findAllowance = await this.allowanceRepository.findById(orgId, allowanceId);
    if (!findAllowance) {
      throw new Error('Allowance not found');
    }

    if (allowanceDatas.slug && allowanceDatas.slug !== findAllowance.slug) {
      const duplicateAllowance = await this.allowanceRepository.findBySlug(
        allowanceDatas.slug,
        orgId
      );
      if (duplicateAllowance) {
        throw new Error('An allowance with this slug already exists.');
      }
    }

    const updateAllowance = await this.allowanceRepository.update(
      allowanceDatas,
      orgId,
      allowanceId
    );

    return updateAllowance;
  }
}

module.exports = UpdateAllowanceStrategies;
