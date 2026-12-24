const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const createExitFormalitySchema = Joi.object({

    exit_date: Joi.date()
        .iso()
        .optional() // ISO 8601 format (YYYY-MM-DD)
        .allow(null)
        .messages({
            'date.base': 'Exit date must be a valid date.',
            'date.iso': 'Exit date must follow the ISO 8601 format (YYYY-MM-DD).'
        }),

    settlement_date: Joi.date()
        .iso()
        .allow(null)
        .optional()
        .messages({
            'date.base': 'Settlement date must be a valid date.',
            'date.iso': 'Settlement date must follow the ISO 8601 format (YYYY-MM-DD).',
        }),

    reason_for_exit: Joi.string()
        .max(255)
        .allow('')
        .optional()
        .messages({
            'string.base': 'Reason for exit must be a string.',
            'string.empty': 'Reason for exit is required.',
        }),

});

const updateExitFormalitySchema = Joi.object({
    exit_formality_id: Joi.number().optional(),
    exit_date: Joi.date()
        .iso()
        .optional() // ISO 8601 format (YYYY-MM-DD)
        .allow(null)
        .messages({
            'date.base': 'Exit date must be a valid date.',
            'date.iso': 'Exit date must follow the ISO 8601 format (YYYY-MM-DD).'
        }),

    settlement_date: Joi.date()
        .iso()
        .allow(null)
        .optional()
        .messages({
            'date.base': 'Settlement date must be a valid date.',
            'date.iso': 'Settlement date must follow the ISO 8601 format (YYYY-MM-DD).',
        }),

    reason_for_exit: Joi.string()
        .max(255)
        .allow('')
        .optional()
        .messages({
            'string.base': 'Reason for exit must be a string.',
            'string.empty': 'Reason for exit is required.',
        }),
});

module.exports = {
    validateCreateExitFormality: validateSchema(createExitFormalitySchema),
    validateUpdateExitFormality: validateSchema(updateExitFormalitySchema),
};
