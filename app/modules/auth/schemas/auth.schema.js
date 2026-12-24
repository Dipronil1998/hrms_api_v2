const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const createUserSchema = Joi.object({
  first_name: Joi.string().min(3).max(50).required(),
  last_name: Joi.string().min(3).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).max(255).optional(),
  phone: Joi.number()
    .integer()
    .required()
    .custom((value, helpers) => {
      if (!/^[6-9][0-9]{9}$/.test(value.toString())) {
        return helpers.error('any.invalid');
      }
      return value;
    }),
  user_type: Joi.string()
    .valid('admin', 'agent', 'organization_admin', 'employee', 'single')
    .required(),
});

const updateUserSchema = Joi.object({
  username: Joi.string().min(3).max(50).optional(),
  password: Joi.string().min(6).max(255).optional(),
  email: Joi.string().email().optional(),
  userType: Joi.string()
    .valid('admin', 'agent', 'organization_admin', 'employee', 'single')
    .optional(),
});

const signInUserSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).max(255).required(),
});

module.exports = {
  validateCreateUser: validateSchema(createUserSchema),
  validateUpdateUser: validateSchema(updateUserSchema),
  validateSignInUser: validateSchema(signInUserSchema),
};
