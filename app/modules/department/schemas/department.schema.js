const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const createDepartmentSchema = Joi.object({
  deptName: Joi.string().min(2).max(100).required(),
  orgId: Joi.number().integer().optional(),
  status: Joi.boolean().required()
});

const updateDepartmentSchema = Joi.object({
  deptName: Joi.string().min(2).max(100).optional(),
  orgId: Joi.number().integer().optional(),
  status: Joi.boolean().required()
});

module.exports = {
  validateCreateDepartment: validateSchema(createDepartmentSchema),
  validateUpdateDepartment: validateSchema(updateDepartmentSchema),
};
