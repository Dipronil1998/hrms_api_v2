const Joi = require('joi');

const employeeImportSchema = Joi.object({
    email: Joi.string()
        .optional()
        .allow("", null)
        .email({ tlds: { allow: false } }) // Disables TLD validation
        // .required()
        .messages({
            "string.email": "Invalid email format.",
            "string.empty": "Email is required.",
        }),
    // gender: Joi.string()
    //     .valid("male", "female", "other", "")
    //     .allow("", null)
    //     .optional(),
    guardian_name: Joi.string().allow("").required(),
    marital_status: Joi.string()
        .valid("single", "married", "divorced", "widowed", "")
        .allow("")
        .optional(),
    phone: Joi.number()
        .integer()
        .required()
        .custom((value, helpers) => {
            const trimmedValue = value.toString().trim();
            if (trimmedValue === "") {
                return helpers.error("any.required");
            } else {
                if (!/^[6-9][0-9]{9}$/.test(trimmedValue)) {
                    return helpers.error("any.invalid");
                }
            }

            return Number(trimmedValue); // Return as a number
        })
        .messages({
            "any.required": "Phone number is required.",
            "number.empty": "Phone number is required.",
            "number.base": "Phone number is required.",
            "any.invalid": "Invalid phone number format.",
        }),
    employment_type: Joi.string().required().messages({
        "string.pattern.base": "Employment Type is required.",
        "string.base": "Employment Type is required.",
        "string.empty": "Employment Type is required.",
    }),
    // join_date: Joi.date().iso().required().messages({
    //     "date.base": "Join Date must be a valid date.",
    //     "date.format": "Join Date must be in 'YYYY-MM-DD' format.",
    //     "any.required": "Join Date is required.",
    // }),

    // date_of_birth: Joi.date().iso().required().messages({
    //     "date.base": "Date of Birth Date must be a valid date.",
    //     "date.format": "Date of Birth must be in 'YYYY-MM-DD' format.",
    //     "any.required": "Date of Birth is required.",
    // }),

    // shift_type: Joi.string().required(),
    permanent_address: Joi.string().min(3).max(500)
        // .required()
        .optional()
        .allow("", null)
        .messages({
            // "string.empty": "Address is required.",
            // "any.required": "Address is required.",
            // "any.invalid": "Address is required.",

            "string.min": "Address must be at least 3 characters.",
            "string.max": "Address must not exceed 500 characters.",
        }),
    permanent_city: Joi.string().min(2).max(300)
        // .required()
        .optional()
        .allow("", null)
        .messages({
            // "string.empty": "City is required.",
            // "any.required": "City is required.",
            // "any.invalid": "City is required.",

            "string.min": "City must be at least 2 characters.",
            "string.max": "City must not exceed 300 characters.",
        }),
    state_id: Joi.number().integer()
        // .required()
        .optional()
        .allow("", null)
        .messages({
            "number.base": "State not valid.",
        }),
    permanent_country: Joi.string().min(3).max(100)
        // .required()
        .optional()
        .allow("", null)
        .messages({
            "string.min": "Country must be at least 3 characters.",
            "string.max": "Country must not exceed 100 characters."
        }),
    permanent_pincode: Joi.string()
        .pattern(/^\d{6}$/)
        // .required()
        .optional()
        .allow("", null)
        .messages({
            // "string.empty": "Pincode is required.",
            // "any.invalid": "Pincode is required.",

            "string.pattern.base": "Pincode must be exactly 6 digits.",
        }),
    esi_availability: Joi.string()
        .valid('yes', 'no')
        .required()
        .messages({
            'any.only': "ESI Availability must be 'yes' or 'no'.",
            'any.required': 'ESI Availability is required.',
        }),
    epf_availability: Joi.string()
        .valid('yes', 'no')
        .required()
        .messages({
            'any.only': "EPF Availability must be 'yes' or 'no'.",
            'any.required': 'EPF Availability is required.',
        }),
    // member_payroll: Joi.string()
    //     .when('epf_availability', {
    //         is: 'Yes',
    //         then: Joi.required(),
    //         otherwise: Joi.allow('').optional(),
    //     })
    //     .valid('Yes', 'No', 'yes', 'no')
    //     .optional()
    //     .messages({
    //         'any.only': "Member Payroll  must be 'Yes' or 'No'.",
    //     }),
    // epf_id_ac_no: Joi.string().when('member_payroll', {
    //     is: 'Yes',
    //     then: Joi.required(),
    //     otherwise: Joi.optional().allow('')
    // }),
    // Conditional fields for ESI availability
    esic_insurance_number: Joi.string()
        .when('esi_availability', {
            is: 'Yes',
            then: Joi.required(),
            otherwise: Joi.allow('').optional(),
        })
        .messages({
            'any.required': 'ESIC Insurance Number is required if ESI is available.',
        }),
    esic_registration_date: Joi.date().iso().allow('', null)
        .when('esi_availability', {
            is: 'Yes',
            then: Joi.required(),
            otherwise: Joi.allow('', null).optional(),
        })
        .messages({
            'any.required': 'ESIC Registration Date is required if ESI is available.',
            "date.format": "ESIC Registration Date must be in 'YYYY-MM-DD' format.",
        }),

    // Conditional fields for EPF availability
    uan_no: Joi.string()
        .when('epf_availability', {
            is: 'yes',
            then: Joi.required(),
            otherwise: Joi.allow('').optional(),
        })
        .messages({
            'any.required': 'UAN Number is required if EPF is available.',
        }),
    employee_contribution: Joi.string()
        .when('epf_availability', {
            is: 'yes',
            then: Joi.required(),
            otherwise: Joi.allow('').optional(),
        })
        .messages({
            'any.required': 'Employee Contribution is required if EPF is available.',
        }),
    retired_govt_employee: Joi.string()
        .when('epf_availability', {
            is: 'yes',
            then: Joi.required(),
            otherwise: Joi.allow('').optional(),
        })
        .messages({
            'any.required': 'Retired Govt Employee is required if EPF is available.',
        }),

    bank_name: Joi.string().allow("", null).optional(),
    branch_name: Joi.string().allow("", null).optional(),
    account_number: Joi.string().pattern(/^\d{8,18}$/).allow("", null).optional(),
    ifsc_code: Joi.string()
        .allow("", null)
        .pattern(/^[A-Z]{4}\d{7}$/, 'IFSC code')
        .optional()
        .messages({
            'string.pattern.base': 'Invalid account number or IFSC code format.'
        }),
}).unknown(true);

module.exports = employeeImportSchema;
