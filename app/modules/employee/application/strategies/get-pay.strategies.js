// const Pay = require('../../entities/pay.entity');
// const { validateUpdatePay } = require('../../schemas/pay.schema');
// const PayFactory = require('../factories/p');

class GetPayAndKycStrategies {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }
  async execute(empId) {

    const PayAndKyc = await this.employeeRepository.getPayAndKyc(empId);
    return PayAndKyc;
  }
}

module.exports = GetPayAndKycStrategies;
