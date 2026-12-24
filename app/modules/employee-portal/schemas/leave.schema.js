const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const applyLeaveSchema = Joi.object({
  start_date: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).required(),
  end_date: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).required().custom((value, helpers) => {
    const startDate = helpers.state.ancestors[0].start_date;
    if (new Date(value) < new Date(startDate)) {
        return helpers.message('"end_date" must be greater than or equal to "start_date"');
    }
    return value;
  }),
  reason: Joi.string().required(),
})

module.exports = {
  validateApplyLeave: validateSchema(applyLeaveSchema),
};
