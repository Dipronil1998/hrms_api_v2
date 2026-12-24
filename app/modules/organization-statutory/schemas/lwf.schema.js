const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const lwfSchema = Joi.object({
  is_allow_lwf: Joi.boolean().optional(),
  org_id: Joi.number().integer().optional(),
});

module.exports = {
  validateLwf: validateSchema(lwfSchema),
};
