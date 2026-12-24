const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const createAllowanceSchema = Joi.object({
  allowanceName: Joi.string().min(2).max(100).required(),
  slug: Joi.string().min(2).max(100).required(),
  orgId: Joi.number().integer().allow(null).optional(),
  allowanceType: Joi.string().required(),
  allowanceValue: Joi.number().integer().min(0).required(),
  noWorkNoPay: Joi.boolean().optional().default(true),
  isEsiWages: Joi.boolean().optional().default(true),
  isEpfWages: Joi.boolean().optional().default(true),
  status: Joi.boolean().optional().default(true),
}).unknown(true);

const updateAllowanceSchema = Joi.object({
  allowanceName: Joi.string().min(2).max(100).optional(),
  slug: Joi.string().min(2).max(100).optional(),
  orgId: Joi.number().integer().allow(null).optional(),
  allowanceType: Joi.string().optional(),
  allowanceValue: Joi.number().integer().min(0).optional(),
  noWorkNoPay: Joi.boolean().optional(),
  isEsiWages: Joi.boolean().optional(),
  isEpfWages: Joi.boolean().optional(),
  status: Joi.boolean().optional(),
}).unknown(true);

module.exports = {
  validateCreateAllowance: validateSchema(createAllowanceSchema),
  validateUpdateAllowance: validateSchema(updateAllowanceSchema),
};
