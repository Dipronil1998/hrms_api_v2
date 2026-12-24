const Pay = require('../../entities/pay.entity');
const { validateCreatePay } = require('../../schemas/pay.schema');
// const PayFactory = require('../factories/p');

class CreatePayAndKycStrategies {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }



  async execute(payData, empId) {

    const validatedData = validateCreatePay(payData);
    let pay = new Pay(validatedData);


    pay = {
      ...pay,
      employee_id: Number(empId)
    }

    const savedPayAndKyc = await this.employeeRepository.createPayAndKyc(pay, payData);

    // const formObject = BenefitFactory.toObject(savedPayAndKyc);

    return savedPayAndKyc;
  }
}

module.exports = CreatePayAndKycStrategies;
