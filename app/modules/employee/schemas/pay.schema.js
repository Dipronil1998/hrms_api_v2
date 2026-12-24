const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');
const roles = ["Fixed", "Wages"];


const createPayAndKycSchema = Joi.object({
  salary_type: Joi.string()
    .valid("fixed", "wages")
    .required()
    .messages({
      "any.required": "Salary Type is required",
      "any.only": "Invalid Salary Type",
    }),
  payment_mode: Joi.string()
    .valid("one-time", "monthly")
    .when("salary_type", {
      is: "fixed",
      then: Joi.required().messages({
        "any.required": "payment mode Mode is required for Wages Salary Type",
      }),
      otherwise: Joi.when('Salary_type', {
        is: 'wages',
        then: Joi.allow(''),
        otherwise: Joi.optional(),
      }),
    }),
  ammount: Joi.number()
    .positive()
    .when("salary_type", {
      is: Joi.valid("fixed", "wages"),
      then: Joi.required().messages({
        "any.required": "Amount is required",
      }),
    }),

  payment_by: Joi.string()
    .valid("account_transfer", "cheque", "cash")
    .when("salary_type", {
      is: Joi.valid("fixed", "wages"),
      then: Joi.required().messages({
        "any.required": "Payment By is required",
      }),
    }),

  wages_type: Joi.string()
    .valid("days", "hours", "per")
    .when("salary_type", {
      is: "wages",
      then: Joi.required().messages({
        "any.required": "Wage Type Mode is required for Wages Salary Type",
      }),
      otherwise: Joi.when('salary_type', {
        is: 'fixed',
        then: Joi.allow(''),
        otherwise: Joi.optional(),
      }),
    }),

  wages_rate: Joi.alternatives()
    .try(Joi.string().pattern(/^[1-9]\d*$/), Joi.number().positive())
    .when("salary_type", {
      is: "wages",
      then: Joi.required().messages({
        "any.required": "Wage Rate is required for Wages Salary Type",
        "number.base": "Wage Rate must be a number",
        "number.positive": "Wage Rate must be a positive number",
        "string.pattern.base": "Wage Rate must be a valid positive number (string)",
      }),
      otherwise: Joi.allow(''),
    }),

  wages_payment_mode: Joi.string()
    .valid("weekly", "fortnight_pay", "monthly")
    .when("salary_type", {
      is: "wages",
      then: Joi.required().messages({
        "any.required": "Wage Payment Mode is required for Wages Salary Type",
      }),
      otherwise: Joi.when('salary_type', {
        is: 'fixed',
        then: Joi.allow(''),
        otherwise: Joi.optional(),
      }),
    }),

    wages_days: Joi.number()
    // .try(Joi.string())
    .when("salary_type", {
      is: "wages",
      then: Joi.required().messages({
        // "any.required": "Wage Days is required for Wages Salary Type",
        "number.base": "Wage Days must be a number",
        "number.positive": "Wage Days must be a positive number",
        "string.pattern.base": "Wage Days must be a valid positive number (string)",
      }),
      otherwise: Joi.when('salary_type', {
        is: 'fixed',
        then: Joi.allow(''),
        otherwise: Joi.optional(),
      })
    }),
  

  // Bank Details
  bank_name: Joi.string()
    .when('payment_by', {
      is: 'account_transfer',
      then: Joi.required().messages({
        "any.required": "Bank Name is required",
      }),
      otherwise: Joi.forbidden(),
    }),

  branch_name: Joi.string()
    .when('payment_by', {
      is: 'account_transfer',
      then: Joi.required().messages({
        "any.required": "Branch Name is required",
      }),
      otherwise: Joi.forbidden(),
    }),

  account_number: Joi.number()
    .integer()
    .positive()
    .when('payment_by', {
      is: 'account_transfer',
      then: Joi.required().messages({
        "number.base": "Account Number must be a number",
        "number.positive": "Account Number must be positive",
        "number.integer": "Account Number must be an integer",
        "any.required": "Account Number is required",
      }),
      otherwise: Joi.forbidden(),
    }),

  ifsc_code: Joi.string()
    .regex(/^[A-Za-z]{4}\d{7}$/)
    .when('payment_by', {
      is: 'account_transfer',
      then: Joi.required().messages({
        "string.pattern.base": "Invalid IFSC Code",
        "any.required": "IFSC Code is required",
      }),
      otherwise: Joi.forbidden(),
    }),


}).unknown(true);


// const createPayAndKycSchema = Joi.object({
//     salary_type: Joi.string()
//         .valid(...roles)
//         .required()
//         .messages({ 'any.required': 'Salary Type is required.' }),
//     payment_mode: Joi.when('salary_type', {
//         is: "Fixed Amount",
//         then: Joi.string()
//             .valid('One time', 'Monthly')
//             .required()
//             .messages({ 'any.required': 'Payment Mode is required when Salary Type is Fixed Amount.' }),
//         otherwise: Joi.optional().allow(null),
//     }),
//     amount: Joi.string().when('salary_type', { 
//         is: "Fixed Amount", 
//         then: Joi.string().required().messages(
//             { 'any.required': 'Amount is required when Salary Type is Fixed Amount.' }),
//         otherwise: Joi.optional().allow(null),
//     }),
//     wages_type: Joi.string().when('salary_type', {
//         is: "Wages",
//         then: Joi.string().valid('Days', 'Hour', 'Pieces').required().messages({
//             'any.required': 'Payment Mode is required when Salary Type is Wages.'
//         }),
//         otherwise: Joi.optional().allow(null),
//     }),
//     wages_rate: Joi.string().when('salary_type', {
//         is: "Wages",
//         then: Joi.string().required().messages({
//             'any.required': 'Wages Rate is required when Salary Type is Wages.'
//         }),
//         otherwise: Joi.optional().allow(null),
//     }),
//     wages_payment_mode: Joi.string().when('salary_type', {
//         is: "Wages",
//         then: Joi.string().valid("Weekly", "Monthly", "Fortnight Pay").required().messages({
//             'any.required': 'Wages Payment Mode is required when Salary Type is Wages.'
//         }),
//         otherwise: Joi.optional().allow(null),
//     }),
//     wages_day: Joi.string().when('salary_type', {
//         is: "Wages",
//         then: Joi.string().optional().messages({
//             'any.required': 'Wages Day is required when Salary Type is Wages.'
//         }),
//         otherwise: Joi.optional().allow(null),
//     }),
//     amount: Joi.string().when('salary_type', {
//         is: "Wages",
//         then: Joi.string().required().messages({
//             'any.required': 'Gross Salary is required when Salary Type is Fixed Amount.'
//         })
//     }),
//     payment_by: Joi.string()
//         .valid("Account Transfer", "Cheque", "Cash")
//         .required()
//         .messages({ 'any.required': 'Payment By is required.' }),

//     bank_name: Joi.string().when('payment_by', {
//         is: "Account Transfer",
//         then: Joi.string()
//             .pattern(/^[A-Za-z\s]+$/)
//             .required()
//             .messages({
//                 'string.pattern.base': 'Bank Name must only contain alphabetic characters.',
//                 'any.required': 'Bank Name is required when Payment By is Account Transfer.',
//             }),
//         otherwise: Joi.optional().allow(null),
//     }),
//     branch_name: Joi.string()
//         .optional()
//         .messages({
//             'string.base': 'Branch Name must be a string.',
//         }),
//     account_number: Joi.string().when('payment_by', {
//         is: "Account Transfer",
//         then: Joi.string()
//             .pattern(/^\d+$/)
//             .min(8)
//             .max(18)
//             .required()
//             .messages({
//                 'string.pattern.base': 'Account Number must only contain numeric values.',
//                 'string.min': 'Account Number must be at least 8 digits long.',
//                 'string.max': 'Account Number must not exceed 18 digits.',
//                 'any.required': 'Account Number is required when Payment By is Account Transfer.',
//             }),
//         otherwise: Joi.optional().allow(null),
//     }),
//     ifsc_code: Joi.string().when('payment_by', {
//         is: "Account Transfer",
//         then: Joi.string()
//             .pattern(/^[A-Z]{4}\d{7}$/)
//             .required()
//             .messages({
//                 'string.pattern.base': 'IFSC Code must match the format (4 alphabetic characters followed by 7 numeric characters).',
//                 'any.required': 'IFSC Code is required when Payment By is Account Transfer.',
//             }),
//         otherwise: Joi.optional().allow(null),
//     }),
// kyc_additional_info: Joi.array().items(
//     Joi.object({
//         document_type: Joi.string().valid(
//             'Aadhaar Card',
//             'Voter ID',
//             'PAN Card',
//             'Driving License',
//             'Passport',
//             'Bank Passbook',
//             'Cancelled Cheque',
//             'Experience Letter',
//             'Offer Letter',
//             'Education and Qualification Documents',
//             'Marksheet/Transcript',
//             'Salary Slip'
//         ).required(),
//         document_number: Joi.string().alphanum().required(),
//         attachment: Joi.string()
//             .pattern(/\.(pdf|jpg|png)$/i, 'Document file format')
//             .max(2 * 1024 * 1024) // Maximum file size of 2MB
//             .required(),
//         mandatory: Joi.boolean().required(),
//     })
// ).min(1).required()
// }).unknown(true)
const updatePayAndKycSchema = Joi.object({
  salary_type: Joi.string()
    .valid("fixed", "wages")
    .required()
    .messages({
      "any.required": "Salary Type is required",
      "any.only": "Invalid Salary Type",
    }),
  payment_mode: Joi.string()
    .valid("one-time", "monthly")
    .when("Salary_type", {
      is: "fixed",
      then: Joi.required().messages({
        "any.required": "payment mode Mode is required for Wages Salary Type",
      }),
      otherwise: Joi.when('Salary_type', {
        is: 'wages',
        then: Joi.allow(''),
        otherwise: Joi.optional(),
      }),
    }),
  ammount: Joi.number()
    .positive()
    .when("salary_type", {
      is: Joi.valid("fixed", "wages"),
      then: Joi.required().messages({
        "any.required": "Amount is required",
      }),
    }),

  payment_by: Joi.string()
    .valid("account_transfer", "cheque", "cash")
    .when("salary_type", {
      is: Joi.valid("fixed", "wages"),
      then: Joi.required().messages({
        "any.required": "Payment By is required",
      }),
    }),

  wages_type: Joi.string()
    .valid("days", "hours", "per")
    .when("salary_type", {
      is: "wages",
      then: Joi.required().messages({
        "any.required": "Wage Type Mode is required for Wages Salary Type",
      }),
      otherwise: Joi.when('salary_type', {
        is: 'fixed',
        then: Joi.allow(''),
        otherwise: Joi.optional(),
      }),
    }),

  wages_rate: Joi.alternatives()
    .try(Joi.string().pattern(/^[1-9]\d*$/), Joi.number().positive())
    .when("salary_type", {
      is: "wages",
      then: Joi.required().messages({
        "any.required": "Wage Rate is required for Wages Salary Type",
        "number.base": "Wage Rate must be a number",
        "number.positive": "Wage Rate must be a positive number",
        "string.pattern.base": "Wage Rate must be a valid positive number (string)",
      }),
      otherwise: Joi.allow(''),
    }),

  wages_payment_mode: Joi.string()
    .valid("weekly", "fortnight_pay", "monthly")
    .when("salary_type", {
      is: "wages",
      then: Joi.required().messages({
        "any.required": "Wage Payment Mode is required for Wages Salary Type",
      }),
      otherwise: Joi.when('salary_type', {
        is: 'fixed',
        then: Joi.allow(''),
        otherwise: Joi.optional(),
      }),
    }),

  wages_days: Joi.alternatives()
    .try(Joi.string().pattern(/^[1-9]\d*$/), Joi.number().positive())
    .when("salary_type", {
      is: "wages",
      then: Joi.required().messages({
        "any.required": "Wage Days is required for Wages Salary Type",
        "number.base": "Wage Days must be a number",
        "number.positive": "Wage Days must be a positive number",
        "string.pattern.base": "Wage Days must be a valid positive number (string)",
      }),
      otherwise: Joi.allow(''),
    }),

  // Bank Details
  bank_name: Joi.string()
    .when('payment_by', {
      is: 'account_transfer',
      then: Joi.required().messages({
        "any.required": "Bank Name is required",
      }),
      otherwise: Joi.forbidden(),
    }),

  branch_name: Joi.string()
    .when('payment_by', {
      is: 'account_transfer',
      then: Joi.required().messages({
        "any.required": "Branch Name is required",
      }),
      otherwise: Joi.forbidden(),
    }),

  account_number: Joi.number()
    .integer()
    .positive()
    .when('payment_by', {
      is: 'account_transfer',
      then: Joi.required().messages({
        "number.base": "Account Number must be a number",
        "number.positive": "Account Number must be positive",
        "number.integer": "Account Number must be an integer",
        "any.required": "Account Number is required",
      }),
      otherwise: Joi.forbidden(),
    }),

  ifsc_code: Joi.string()
    .regex(/^[A-Za-z]{4}\d{7}$/)
    .when('payment_by', {
      is: 'account_transfer',
      then: Joi.required().messages({
        "string.pattern.base": "Invalid IFSC Code",
        "any.required": "IFSC Code is required",
      }),
      otherwise: Joi.forbidden(),
    }),


}).unknown(true)
module.exports = {
  validateCreatePay: validateSchema(createPayAndKycSchema),
  validateUpdatePay: validateSchema(updatePayAndKycSchema),
};
