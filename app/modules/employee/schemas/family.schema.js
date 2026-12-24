const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const createFamilySchema = Joi.object({
    name: Joi.string().pattern(/^[A-Za-z\s]+$/).min(3).max(100).required(),
    relationship: Joi.string().min(1).max(50).required(),
    date_of_birth: Joi.date().optional(),
    is_depend_on_family: Joi.boolean().required(), 
    contact_no: Joi.string().pattern(/^[6-9]\d{9}$/).min(10).max(10).optional(),
    address: Joi.string().max(255).optional(),
    attachment: Joi.string().max(255).optional(), 
});

const updateFamilySchema = Joi.object({
    name: Joi.string().pattern(/^[A-Za-z\s]+$/).min(3).max(100).optional(),
    relationship: Joi.string().min(1).max(50).optional(),
    date_of_birth: Joi.date().optional(),
    is_depend_on_family: Joi.boolean().optional(), 
    contact_no: Joi.string().pattern(/^[6-9]\d{9}$/).min(10).max(10).optional(),
    address: Joi.string().max(255).optional(),
    attachment: Joi.string().max(255).optional(),
});

module.exports = {
    validateCreateFamily: validateSchema(createFamilySchema),
    validateUpdateFamily: validateSchema(updateFamilySchema),
};
