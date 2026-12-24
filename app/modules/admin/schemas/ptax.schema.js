const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const currentYear = new Date().getFullYear();

const taxCalcSchema = Joi.array()
  .items(
    Joi.object({
      min_salary: Joi.number().integer().strict().required(),
      max_salary: Joi.number().integer().strict().optional().allow(null,""),
      tax_amount: Joi.number().integer().required()
    })
  ).custom((taxCal, helpers) => {
    for (let i = 0; i < taxCal.length; i++) {
      const current = taxCal[i];
      const previous = taxCal[i - 1];

      // Check that max_salary is greater than or equal to min_salary
      if (current.max_salary < current.min_salary) {
        return helpers.message(
          `"max_salary" of object at index ${i} must be greater than or equal to "min_salary"`
        );
      }

      // Ensure min_salary is greater than previous max_salary
      if (i > 0 && current.min_salary <= previous.max_salary) {
        return helpers.message(`"min_salary" of object at index ${i} must be greater than "max_salary" of the object at index ${i - 1}`);
      }

      // Ensure last object has no max_salary
      if (i === taxCal.length - 1 && current.max_salary  !== undefined) {
        return helpers.message(`Last object at index ${i} should not have max_salary.`);
      }

      // Ensure min_salary and max_salary are present except for last object
      if (i < taxCal.length -1 && (current.max_salary === undefined || current.max_salary === null)) {
        return helpers.message(`"max_salary of object at index ${i} requires.`)
      }
      
    }    
    return taxCal;
  });

const createPtaxSchema = Joi.object({
  year: Joi.number().min(1900).max(currentYear).required(),
  to_year: Joi.number().valid(Joi.ref('year', { adjust: (year) => year + 1 })).required(),
  state_id: Joi.number().required(),
  tax_cal: taxCalcSchema.min(1).required()
});

module.exports = {
  validateCreatePtax: validateSchema(createPtaxSchema),
};
