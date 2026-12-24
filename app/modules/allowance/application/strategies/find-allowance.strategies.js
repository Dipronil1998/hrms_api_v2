const AllowanceFactory = require('../factories/allowance.factory');

class FindAllowanceStrategies {
  constructor(allowanceRepository) {
    this.allowanceRepository = allowanceRepository;
  }

  async execute(data, queryParams) {
    const findAllowances = await this.allowanceRepository.findAll(data, queryParams);
    const formObject = AllowanceFactory.toArrayObject(findAllowances);

    return formObject;
  }
}

module.exports = FindAllowanceStrategies;
