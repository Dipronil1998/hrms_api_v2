const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const createApproveAttendanceSchema = Joi.object({
  date: Joi.date().required(),
});

module.exports = {
  validateCreateApproveAttendance: validateSchema(createApproveAttendanceSchema),
};
