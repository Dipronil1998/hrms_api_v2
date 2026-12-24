const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const createEsiSchema = Joi.object({
  is_esi: Joi.boolean().required(),
  employer_contribution: Joi.number().precision(2).positive().required(),
  employee_contribution: Joi.number().precision(2).positive().required(),
  country: Joi.string().max(100).allow("").optional(),
  esi_code: Joi.when('is_esi', {
    is: true,
    then: Joi.string().max(50).required(),
    otherwise: Joi.string().allow("").optional()
  }),
  coverage_date: Joi.when('is_esi', {
    is: true,
    then: Joi.date().required(),
    otherwise: Joi.date().allow("").optional()
  }),
  esi_office: Joi.string().max(100).allow("").optional(),
  address: Joi.string().max(255).allow("").optional(),
  city: Joi.string().max(100).allow("").optional(),
  state: Joi.number().integer().allow("").optional(),
  pincode: Joi.string().length(6).allow("").optional(),
  location: Joi.string().max(100).allow("").optional(),
  is_including_employee_ctc: Joi.boolean().optional()
});

const updateEsiSchema = Joi.object({
  isEsi: Joi.boolean().optional(),
  esiCode: Joi.string().max(50).optional(),
  coverageDate: Joi.date().optional(),
  employeeContribution: Joi.number().precision(2).positive().optional(),
  employerContribution: Joi.number().precision(2).positive().optional(),
  esiOffice: Joi.string().max(100).optional(),
  address: Joi.string().max(255).allow("").optional(),
  city: Joi.string().max(100).optional(),
  state: Joi.number().integer().optional(),
  country: Joi.string().max(100).optional(),
  pincode: Joi.string().length(6).optional(),
  location: Joi.string().max(100).optional(),
  isIncludingEmployeeCtc: Joi.boolean().optional(),
});

module.exports = {
  validateCreateEsi: validateSchema(createEsiSchema),
  validateUpdateEsi: validateSchema(updateEsiSchema),
};
