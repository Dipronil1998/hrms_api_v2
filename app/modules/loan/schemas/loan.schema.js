const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const createLoanSchema = Joi.object({
    employee_id: Joi.number().required(),
    gross_salary: Joi.number().min(0).required(),
    loan_amount: Joi.number().required()
    .custom((value, helpers) => {
      const grossSalary = helpers.state.ancestors[0].gross_salary; // Access gross_salary from the same object
      console.log(grossSalary, "====", value);
      if (value > grossSalary) { // Check if loan amount exceeds gross_salary
        return helpers.error('any.custom', { message: 'Loan amount should not be greater than gross salary' });
      }
      return value;
    }),

    deduction_type: Joi.string().valid('fixed', 'flexible').required(),
    tenure: Joi.string().required(),
    monthly_deduction: Joi.number().min(0).required()
      .custom((value, helpers) => {
        const grossSalary = helpers.state.ancestors[0].gross_salary;
        if (value > grossSalary) {
          return helpers.error('any.custom', { message: 'Monthly deduction should not be greater than gross salary' });
        }
        return value;
      }),
    loan_issue_date: Joi.date().required(),
    loan_deduction_date: Joi.date().optional()
  }).unknown(true)
// const updateLoanSchema = Joi.object({
//   holidayName: Joi.string().min(3).max(100).optional(),
//   // orgId: Joi.number().integer().optional(),
// }).unknown(true);

module.exports = {
  validateLoan: validateSchema(createLoanSchema),
//   validateUpdateHoliday: validateSchema(updateHolidaySchema),
};
