const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');
const roles = ['salary', 'wages'];

const createBenefitSchema = Joi.object({

    salary_type: Joi.string()
        .valid(...roles)
        .required()
        .messages({ 'any.required': 'Salary Type is required.' }),

    salary_known: Joi.when('salary_type', {
        is: 'salary',
        then: Joi.string()
            .valid('ctc_salary', 'basic_salary')
            .required()
            .messages({ 'any.required': 'Salary Known is required when Salary Type is Salary.' }),
        otherwise: Joi.optional().allow(null),
    }),

    basic_salary: Joi.number()
        .positive()
        .required()
        .messages({ 'any.required': 'Basic Salary is required when Salary Known is Basic Salary.' }),

    gross_salary: Joi.number()
        .positive()
        .required()
        .messages({ 'any.required': 'Gross Salary is required when Salary Known is Gross Salary.' }),

    ctc_salary: Joi.number()
        .positive()
        .required()
        .messages({ 'any.required': 'Ctc Salary is required when Salary Known is Ctc Salary.' }),

    basic_percentage: Joi.when('salary_known', {
        is: 'ctc_salary',
        then: Joi.number()
            .min(50)
            .default(60)
            .messages({
                'number.min': 'Basic Percentage cannot be less than 50%.',
            }),
        otherwise: Joi.optional().allow(null),
    }),

    wages_type: Joi.when('salary_type', {
        is: 'wages',
        then: Joi.string()
            .valid('days', 'hour', 'pieces')
            .required()
            .messages({ 'any.required': 'Wages Type is required when Salary Type is Wages.' }),
        otherwise: Joi.optional().allow(null),
    }),

    wages_rate: Joi.when('salary_type', {
        is: 'wages',
        then: Joi.number()
            .positive()
            .required()
            .messages({ 'any.required': 'Wages Rate is required when Salary Type is Wages.' }),
        otherwise: Joi.optional().allow(null),
    }),

    wages_payment_mode: Joi.when('salary_type', {
        is: 'wages',
        then: Joi.string()
            .valid('weekly', 'monthly', 'fortnight_pay')
            .required()
            .messages({
                'any.required': 'Wages Payment Mode is required when Salary Type is Wages.',
            }),
        otherwise: Joi.optional().allow(null),
    }),

    wages_day: Joi.when('salary_type', {
        is: 'wages',
        then: Joi.number()
            .max(27)
            .default(27)
            .messages({
                'number.max': 'Wages Day cannot be getter than 27 days.',
            }),
        otherwise: Joi.optional().allow(null),
    }),

    payment_mode: Joi.string()
        .valid('account_transfer', 'cheque', 'cash')
        .required()
        .messages({ 'any.required': 'Payment Mode is required.' }),

    ot_rate: Joi.number()
        .positive()
        .optional().allow(null)
        .messages({ 'number.positive': 'OT Rate must be a positive number.' }),

    labour_welfare_fund: Joi.string()
        .valid('Yes', 'No')
        .required()
        .messages({
            'any.required': 'Labour Welfare Fund selection is required.',
        }),

    employee_allowance: Joi.alternatives().try(
        Joi.array()
            .items(
                Joi.object({
                    allowance_id: Joi.number().positive().required(),
                    allowance_name: Joi.string().required(),
                    allowance_type: Joi.string().valid('fixed', 'percentage').required(),
                    allowance_value: Joi.number().positive().required(),
                    no_work_no_pay: Joi.boolean().required(),
                    is_esi_wages: Joi.boolean().required(),
                    is_epf_wages: Joi.boolean().required(),
                })
            )
            .messages({ 'any.required': 'Employee Allowance must be an array of objects.' }),
        Joi.allow(null)
    ).optional()
});

const updateBenefitSchema = Joi.object({
    employee_benefit_id: Joi.number().optional(),

    salary_type: Joi.string()
        .valid(...roles)
        .required()
        .messages({ 'any.required': 'Salary Type is required.' }),

    salary_known: Joi.when('salary_type', {
        is: 'salary',
        then: Joi.string()
            .valid('ctc_salary', 'basic_salary')
            .required()
            .messages({ 'any.required': 'Salary Known is required when Salary Type is Salary.' }),
        otherwise: Joi.optional().allow(null),
    }),

    basic_salary: Joi.number()
        .positive()
        .required()
        .messages({ 'any.required': 'Basic Salary is required when Salary Known is Basic Salary.' }),

    gross_salary: Joi.number()
        .positive()
        .required()
        .messages({ 'any.required': 'Gross Salary is required.' }),

    ctc_salary: Joi.number()
        .positive()
        .required()
        .messages({ 'any.required': 'Ctc Salary is required when Salary Known is Ctc Salary.' }),


    basic_percentage: Joi.when('salary_known', {
        is: 'ctc_salary',
        then: Joi.number()
            .min(50)
            .default(60)
            .messages({
                'number.min': 'Basic Percentage cannot be less than 50%.',
            }),
        otherwise: Joi.optional().allow(null),
    }),

    wages_type: Joi.when('salary_type', {
        is: 'wages',
        then: Joi.string()
            .valid('days', 'hour', 'pieces')
            .required()
            .messages({ 'any.required': 'Wages Type is required when Salary Type is Wages.' }),
        otherwise: Joi.optional().allow(null),
    }),

    wages_rate: Joi.when('salary_type', {
        is: 'wages',
        then: Joi.number()
            .positive()
            .required()
            .messages({ 'any.required': 'Wages Rate is required when Salary Type is Wages.' }),
        otherwise: Joi.optional().allow(null),
    }),

    wages_payment_mode: Joi.when('salary_type', {
        is: 'wages',
        then: Joi.string()
            .valid('weekly', 'monthly', 'fortnight_pay')
            .required()
            .messages({
                'any.required': 'Wages Payment Mode is required when Salary Type is Wages.',
            }),
        otherwise: Joi.optional().allow(null),
    }),

    wages_day: Joi.when('salary_type', {
        is: 'wages',
        then: Joi.number()
            .max(27)
            .default(27)
            .messages({
                'number.max': 'Wages Day cannot be getter than 27 days.',
            }),
        otherwise: Joi.optional().allow(null),
    }),

    payment_mode: Joi.string()
        .valid('account_transfer', 'cheque', 'cash')
        .required()
        .messages({ 'any.required': 'Payment Mode is required.' }),

    ot_rate: Joi.number()
        .positive()
        .optional().allow(null)
        .messages({ 'number.positive': 'OT Rate must be a positive number.' }),

    labour_welfare_fund: Joi.string()
        .valid('Yes', 'No')
        .required()
        .messages({
            'any.required': 'Labour Welfare Fund selection is required.',
        }),

    employee_allowance: Joi.alternatives().try(
        Joi.array()
            .items(
                Joi.object({
                    allowance_id: Joi.number().positive().required(),
                    allowance_name: Joi.string().required(),
                    allowance_type: Joi.string().valid('fixed', 'percentage').required(),
                    allowance_value: Joi.number().positive().required(),
                    no_work_no_pay: Joi.boolean().required(),
                    is_esi_wages: Joi.boolean().required(),
                    is_epf_wages: Joi.boolean().required(),
                })
            )
            .messages({ 'any.required': 'Employee Allowance must be an array of objects.' }),
        Joi.allow(null)
    ).optional()
});

module.exports = {
    validateCreateBenefit: validateSchema(createBenefitSchema),
    validateUpdateBenefit: validateSchema(updateBenefitSchema),
};
