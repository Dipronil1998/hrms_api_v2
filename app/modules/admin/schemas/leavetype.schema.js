const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const createLeaveTypeSchema = Joi.object({
  leave_type_name: Joi.string().min(2).max(100).pattern(/^[a-zA-Z\s]+$/).required()
});

module.exports = {
  validateLeaveType: validateSchema(createLeaveTypeSchema),
};
