const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const createDesignationSchema = Joi.object({
  designationName: Joi.string().min(2).max(50).required(),
  orgId: Joi.number().required(),
  status: Joi.boolean().required(),
  dept_id: Joi.number().integer().allow(null, "").optional()
});

const updateDesignationSchema = Joi.object({
  designationName: Joi.string().min(2).max(100).optional(),
  status: Joi.boolean().required(),
  dept_id: Joi.number().integer().allow(null, "").optional()
});

module.exports = {
  validateDesignation: validateSchema(createDesignationSchema),
  validateUpdateDesignation: validateSchema(updateDesignationSchema),
};
