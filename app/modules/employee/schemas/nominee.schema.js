const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const createNomineeSchema = Joi.object({
    name: Joi.string()
        .pattern(/^[A-Za-z\s]+$/)
        .min(3)
        .max(100)
        .required(),
    relationship: Joi.string().min(1).max(50).required(),
    date_of_birth: Joi.date().optional(),
    contact_no: Joi.string()
        .pattern(/^[6-9]\d{9}$/)
        .min(10)
        .max(10)
        .optional(),
    percentage_of_benefit: Joi.number().integer().min(1).max(100).required(),
    address: Joi.string().min(1).max(255).allow('').optional(),
    attachment: Joi.string().max(255).allow('').optional(),
    bank_name: Joi.string().min(1).max(100).allow('').optional(),
    account_number: Joi.string().pattern(/^\d{9,18}$/).allow('').optional(),
    ifcs: Joi.string().pattern(/^[A-Z]{4}0[A-Z0-9]{6}$/).allow('').optional(),
});

const updateNomineeSchema = Joi.object({
    name: Joi.string()
        .pattern(/^[A-Za-z\s]+$/)
        .min(3)
        .max(100)
        .optional(),
    relationship: Joi.string().min(1).max(50).optional(),
    date_of_birth: Joi.date().optional(),
    contact_no: Joi.string()
        .pattern(/^[6-9]\d{9}$/)
        .min(10)
        .max(10)
        .optional(),
    percentage_of_benefit: Joi.number().integer().min(1).max(100).required(),
    address: Joi.string().min(1).max(255).allow('').optional(),
    attachment: Joi.string().max(255).allow('').optional(),
    bank_name: Joi.string().min(1).max(100).allow('').optional(),
    account_number: Joi.string().pattern(/^\d{9,18}$/).allow('').optional(),
    ifcs: Joi.string().pattern(/^[A-Z]{4}0[A-Z0-9]{6}$/).allow('').optional(),
});

module.exports = {
    validateCreateNominee: validateSchema(createNomineeSchema),
    validateUpdateNominee: validateSchema(updateNomineeSchema),
};
