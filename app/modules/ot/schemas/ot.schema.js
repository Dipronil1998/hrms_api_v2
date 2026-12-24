const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const createOtSchema = Joi.object({
  empId: Joi.number().integer().required(),
  hour: Joi.number().integer().allow(null, "").required().max(24),
  minute: Joi.number().integer().max(59).when('hour', {
    is: Joi.valid(null, ""),
    then: Joi.required(),
    otherwise: Joi.optional().allow(null, "")
  }),
  date: Joi.date().required(),
});

const createApproveOtSchema = Joi.object({
  date: Joi.date().max('now').required().messages({
    'date.max': 'Date cannot be in the future.',
    'any.required': 'Date is required.',
  }),
});

module.exports = {
  validateCreateOt: validateSchema(createOtSchema),
  validateCreateApproveOt: validateSchema(createApproveOtSchema)
};
