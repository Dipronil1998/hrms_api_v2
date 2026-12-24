const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const updateSalarySchema = Joi.object({
    ot_hour: Joi.number().positive().optional().allow(null, ""),
    tds: Joi.number().positive().optional().allow(null, ""),
    // loan_advance: Joi.number().positive().optional().allow(null,""),
    bonus_amount: Joi.number().positive().optional().allow(null, ""),
    incentive_amount: Joi.number().positive().optional().allow(null, ""),
    advance_amount: Joi.number().positive().optional().allow(null, ""),
    canteen: Joi.number().positive().optional().allow(null, ""),
    epf_arrear: Joi.number().positive().optional().allow(null, ""),
    esic_arrear: Joi.number().positive().optional().allow(null, ""),
    gross_arrear: Joi.number().positive().optional().allow(null, ""),
    any_other_amt: Joi.number().positive().optional().allow(null, ""),
    any_other_deduction: Joi.number().positive().optional().allow(null, ""),
    no_work_for_full_month: Joi.boolean().optional().default(false).allow(null, ""),
    remarks: Joi.string().optional().allow(null, "")


});

module.exports = {
    validateUpdateSalary: validateSchema(updateSalarySchema),
};