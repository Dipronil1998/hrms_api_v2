const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const organizationWeeklyHolidaySchema = Joi.object({
    days: Joi.number().valid(
      1, 2, 3, 4, 5, 6, 7
    ).required(),
    repeat: Joi.string().valid(
      'every_week',
      'only_first_week',
      'only_second_week',
      'only_third_week',
      'only_forth_week',
      'only_fifth_week',
      'first_&_third_week',
      'second_&_forth_week'
    ).required(),
  })

module.exports = {
    validateCreateWeeklyHolidaySchema: validateSchema(organizationWeeklyHolidaySchema),
};
