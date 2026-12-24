const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const currentYear = new Date().getFullYear();

const taxCalcSchema = Joi.array().items(
  Joi.object({
    salary: Joi.string().required(),
    tax_amount: Joi.number().required()
  })
);

const createPtaxSchema = Joi.object({
  year: Joi.number().min(1900).max(currentYear).required(),
  to_year: Joi.number().min(1900).max(currentYear).required(),
  state_id: Joi.number().required(),
  tax_cal: taxCalcSchema
});

module.exports = {
  validateCreatePtax: validateSchema(createPtaxSchema),
};
