const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const labourWelfareFundSchema = Joi.object({
  state_id: Joi.number()
    .integer()
    .positive()
    .required()
    .messages({
      'number.base': '"state_id" must be a number',
      'number.integer': '"state_id" must be an integer',
      'number.positive': '"state_id" must be a positive number',
      'any.required': '"state_id" is required',
    }),

  employee_contribution: Joi.number()
    .min(0)
    .required()
    .messages({
      'number.base': '"employee_contribution" must be a number',
      'number.min': '"employee_contribution" must be at least 0',
      'any.required': '"employee_contribution" is required',
    }),

  employer_contribution: Joi.number()
    .min(0)
    .required()
    .messages({
      'number.base': '"employer_contribution" must be a number',
      'number.min': '"employer_contribution" must be at least 0',
      'any.required': '"employer_contribution" is required',
    }),

  deduction_type: Joi.string()
    .valid('half yearly', 'annually') // Adjust as needed
    .required()
    .messages({
      'string.base': '"deduction_type" must be a string',
      'any.only': '"deduction_type" must be one of [half yearly, annually]',
      'any.required': '"deduction_type" is required',
    }),

  first_deduction_month: Joi.string()
    .valid('January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December')
    .required()
    .messages({
      'string.base': '"first_deduction_month" must be a string',
      'any.only': '"first_deduction_month" must be a valid month name',
      'any.required': '"first_deduction_month" is required',
    }),

  second_deduction_month: Joi.string()
    .valid('January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December')
    .required()
    .messages({
      'string.base': '"second_deduction_month" must be a string',
      'any.only': '"second_deduction_month" must be a valid month name',
      'any.required': '"second_deduction_month" is required',
    }),
});

module.exports = {
  validateCreateLWF: validateSchema(labourWelfareFundSchema),
};
