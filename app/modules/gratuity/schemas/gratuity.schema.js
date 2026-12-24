const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const createGratuitySchema = Joi.object({
  gratuityActNo: Joi.when('status', {
    is: true,
    then: Joi.string().min(3).max(100).required(),
    otherwise: Joi.string().allow('').optional()
  }),
  gratuityType: Joi.number().integer().allow(null, "").optional(),
  status: Joi.boolean().required(),
  org_id: Joi.number().integer().optional(),
  coverageDate: Joi.when('status',{
    is: true,
    then: Joi.date().required(),
    otherwise: Joi.date().allow(null, "").optional()
  })
}).unknown(true);

const updateGratuitySchema = Joi.object({
  gratuityActNo: Joi.when('status', {
    is: true,
    then: Joi.string().min(3).max(100).required(),
    otherwise: Joi.string().allow('').optional()
  }),
  gratuityType: Joi.number().integer().allow(null, "").optional(),
  status: Joi.boolean().required(),
  coverageDate: Joi.when('status',{
    is: true,
    then: Joi.date().required(),
    otherwise: Joi.date().allow(null, "").optional()
  })
}).unknown(true);

module.exports = {
  validateCreateGratuity: validateSchema(createGratuitySchema),
  validateUpdateGratuity: validateSchema(updateGratuitySchema),
};
