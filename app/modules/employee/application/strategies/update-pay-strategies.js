const Pay = require('../../entities/pay.entity');
const { validateUpdatePay } = require('../../schemas/pay.schema');
// const PayFactory = require('../factories/p');

class UpdatePayAndKycStrategies {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(payData, empId, id) {

    // const validatedData = validateUpdatePay(payData);
    let pay = new Pay(payData);


    pay = {
      ...pay,
      employee_id: Number(empId)
    }

    const savedPayAndKyc = await this.employeeRepository.updatePayAndKyc(pay,payData, id);

    // const formObject = BenefitFactory.toObject(savedPayAndKyc);

    return savedPayAndKyc;
  }
}

module.exports = UpdatePayAndKycStrategies;
