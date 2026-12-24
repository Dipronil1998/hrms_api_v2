const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const updateComplienceSchema = Joi.object({
  nic_code: Joi.string().max(50).allow("").optional(),
  lic_code: Joi.string().max(50).allow("").optional(),
  org_id: Joi.number().integer().optional(),
});

module.exports = {
  validateCreateComplience: validateSchema(updateComplienceSchema),
};
