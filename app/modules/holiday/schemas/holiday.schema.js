const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const createHolidaySchema = Joi.object({
  holidayName: Joi.string().min(3).max(50).required(),
  // orgId: Joi.number().required(),
}).unknown(true);

const updateHolidaySchema = Joi.object({
  holidayName: Joi.string().min(3).max(100).optional(),
  // orgId: Joi.number().integer().optional(),
}).unknown(true);

module.exports = {
  validateHoliday: validateSchema(createHolidaySchema),
  validateUpdateHoliday: validateSchema(updateHolidaySchema),
};
