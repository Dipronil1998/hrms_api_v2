const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const createStatutorySchema = Joi.object({
    // esi_availability: Joi.boolean().required(),
    // esic_insurance_number: Joi.string()
    //     .when('esi_availability', {
    //         is: true,
    //         then: Joi.required(),
    //         otherwise: Joi.optional(),
    //     }),
    // esic_registration_date: Joi.date()
    //     .when('esi_availability', {
    //         is: true,
    //         then: Joi.required(),
    //         otherwise: Joi.optional(),
    //     }),
    // esic_card_attachment: Joi.string()
    //     .when('esi_availability', {
    //         is: true,
    //         then: Joi.required(),
    //         otherwise: Joi.optional(),
    //     }),

    esi_availability: Joi.boolean().required(),
    esic_insurance_number: Joi.string()
        .when('esi_availability', {
            is: true,
            then: Joi.required(),
            otherwise: Joi.optional().allow(''),
        }),
    // esic_registration_date: Joi.date()
    //     .when('esi_availability', {
    //         is: true,
    //         then: Joi.required(),
    //         otherwise: Joi.optional(),
    //     }),
    epf_availability: Joi.boolean().required(),

    // member_payroll: Joi.alternatives().try(Joi.boolean(), Joi.valid(null)),
    member_payroll: Joi.alternatives()
        .try(
            Joi.boolean(), // Accepts true and false
            Joi.string().valid('null').custom((value) => null) // Converts 'null' to null
        )
        .messages({
            'alternatives.match': '"member_payroll" must be a boolean',
        }),
    epf_id_ac_no: Joi.string().when('member_payroll', {
        is: true,
        then: Joi.required(),
        otherwise: Joi.optional().allow('')
    }),

    uan_no: Joi.string()
        .pattern(/^\d{12}$/)
        .when('epf_availability', {
            is: true,
            then: Joi.required().messages({
                'string.pattern.base': 'UAN number must follow the format: 2 letters (state) + 3 letters (regional office) + 7 digits (establishment ID) + 3 digits (extension code) + 7 digits (PF member ID).',
            }),
            otherwise: Joi.optional().allow(''),
        }),
    ppo_no: Joi.string().allow("").optional(),
    employee_contribution: Joi.string().when(
        'epf_availability', {
        is: true,
        then: Joi.required().messages({
            'any.required': 'Employee contribution is required',
            'string.empty': 'Employee contribution cannot be empty',
        }),
        otherwise: Joi.optional().allow(''),
    }),
    // retired_govt_employee: Joi.alternatives().try(Joi.boolean(), Joi.valid(null)),
    retired_govt_employee: Joi.alternatives()
        .try(
            Joi.boolean(), // Accepts true and false
            Joi.string().valid('null').custom((value) => null) // Converts 'null' to null
        )
        .messages({
            'alternatives.match': '"retired_govt_employee" must be a boolean',
        }),
    // epf_registration_date: Joi.string().optional(),
    // epf_uan_attachment: Joi.string().when('member_payroll', {
    //     is: true,
    //     then: Joi.required(),
    //     otherwise: Joi.optional()
    // }),
    bank_name: Joi.string().optional(),
    branch_name: Joi.string().optional(),
    account_number: Joi.string().optional(),
    ifsc_code: Joi.string()
        .pattern(/^[A-Z]{4}\d{7}$/, 'IFSC code')
        .optional()
        .messages({
            'string.pattern.base': 'IFSC code must follow the format: 4 alphabetic characters followed by 7 numeric characters (e.g., ABCD1234567).',
            'any.required': 'IFSC code is required.',
        }),
}).unknown(true);
module.exports = {
    validateCreateStatutory: validateSchema(createStatutorySchema),
};
