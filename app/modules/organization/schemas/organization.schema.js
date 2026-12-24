const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const createOrganizationSchema = Joi.object({
  org_name: Joi.string().max(200).required(),
  landline: Joi.string()
    .pattern(/^(0[- ]?)?(\(\d{3}\)|\d{3})[- ]?\d{3}[- ]?\d{4}$/).allow("")
    .optional(),
  phone: Joi.number()
    .integer()
    .required()
    .custom((value, helpers) => {
      if (!/^[6-9][0-9]{9}$/.test(value.toString())) {
        return helpers.error('any.invalid');
      }
      return value;
    }),
  email: Joi.string().email().required(),
  domain_name: Joi.string().min(3).max(50).required(),
  tan_no: Joi.string().min(10).max(10).allow("").optional(),
  pan: Joi.string().min(10).max(10).allow("").optional(),
  industry_type: Joi.string().min(2).max(50).allow("").optional(),
  registration_type: Joi.string().min(2).max(100).required(),
  domain_authorization: Joi.number().integer().allow("").optional(),
  date_of_org: Joi.date().allow("").optional(),
  payment_type: Joi.string().min(2).max(100).allow("").required(),
  wages_type: Joi.string()
    .min(2)
    .max(100).allow("")
    .when('payment_type', { is: 'wages', then: Joi.required(), otherwise: Joi.optional() }),
  address: Joi.string().min(5).max(500).allow("").optional(),
  locality: Joi.string().min(2).max(300).allow("").optional(),
  city: Joi.string().min(3).max(300).allow("").optional(),
  state: Joi.number().integer().min(1).allow("").optional(),
  country: Joi.string().min(3).max(100).allow("").optional(),
  pincode: Joi.string()
    .min(6)
    .max(6).allow("")
    .pattern(/^\d{6}$/)
    .optional(),
  landmark: Joi.string().min(3).max(300).allow("").optional(),
  act: Joi.object({
    act_name: Joi.array().allow("").items(Joi.string().min(2).max(100).allow("").optional()).optional(),
    reg_no: Joi.array().allow("").items(Joi.string().min(2).max(100).allow("").optional()).optional(),
  }).optional(),
  logo: Joi.optional(),
  wages_days: Joi.number().allow(null).optional().integer()
});

const createOrganizationBranchSchema = Joi.object({
  branch_name: Joi.string().min(3).max(255).required(),
  contact_number: Joi.string()
    .required()
    .custom((value, helpers) => {
      if (!/^[0-9]{10,11}$/.test(value.toString())) {
        return helpers.error('any.invalid');
      }
      return value;
    }),
  contact_person: Joi.string().min(3).max(255).pattern(/^[a-zA-Z\s]+$/).allow("").optional(),
  email: Joi.string().email().required(),
  date_of_est: Joi.date().allow(null, "").optional(),
  address: Joi.string().min(5).max(500).allow("").optional(),
  locality: Joi.string().min(2).max(300).allow("").optional(),
  city: Joi.string().min(3).max(300).allow("").optional(),
  state: Joi.number().integer().min(1).allow(null).optional(),
  country: Joi.string().min(3).max(100).allow("").optional(),
  pincode: Joi.string()
    .min(6)
    .max(6)
    .pattern(/^\d{6}$/).allow("")
    .optional(),
  landmark: Joi.string().min(3).max(300).allow("").optional(),
});

const updateOrganizationBranchSchema = Joi.object({
  branch_name: Joi.string().min(3).max(255).required(),
  contact_number: Joi.string()
    .required()
    .custom((value, helpers) => {
      if (!/^[0-9]{10,11}$/.test(value.toString())) {
        return helpers.error('any.invalid');
      }
      return value;
    }),
  contact_person: Joi.string().min(3).max(255).pattern(/^[a-zA-Z\s]+$/).allow("").optional(),
  email: Joi.string().email().required(),
  date_of_est: Joi.date().allow(null, "").optional(),
  address: Joi.string().min(5).max(500).allow("").optional(),
  locality: Joi.string().min(2).max(300).allow("").optional(),
  city: Joi.string().min(3).max(300).allow("").optional(),
  state: Joi.number().integer().min(1).allow(null).optional(),
  country: Joi.string().min(3).max(100).allow("").optional(),
  pincode: Joi.string()
    .min(6)
    .max(6)
    .pattern(/^\d{6}$/).allow("")
    .optional(),
  landmark: Joi.string().min(3).max(300).allow("").optional(),
  status: Joi.boolean().optional(),
});

const createOwnershipSchema = Joi.object({
  name: Joi.string().min(3).max(255).required(),
  phone: Joi.string()
    .pattern(/^[6-9]\d{9}$/)
    .required()
    .custom((value, helpers) => {
      if (!/^[6-9]\d{9}$/.test(value)) {
        return helpers.error('any.invalid');
      }
      return value;
    }),
  email: Joi.string().email().required(),
  designation: Joi.string().min(2).max(100).allow("").optional(),
  identity_no: Joi.string().min(1).allow("").optional(),
  pan: Joi.string()
    .pattern(/^[A-Z]{5}[0-9]{4}[A-Z]$/)
    .allow("")
    .optional()
    .custom((value, helpers) => {
      if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(value)) {
        return helpers.error('any.invalid');
      }
      return value;
    }),
});

const createOrganizationBenefitSchema = Joi.object({
  bonus_status: Joi.boolean().required(),
  ex_gratia: Joi.boolean().required(),
  incentive_application: Joi.boolean().required(),
  ot_application: Joi.boolean().required(),
  labour_welfare_fund: Joi.boolean().required(),
  employmentType: Joi.array().items(Joi.string()).required(),
  // isProvisionPeriod: Joi.boolean().required(),
  provisionDays: Joi.number()
    .integer()
    .min(0)
    .allow(null, ''),
  isNoticePeriod: Joi.boolean().required(),
  noticeDays: Joi.number()
    .integer()
    .min(0)
    .allow(null, '')
    .when("isNoticePeriod", {
      is: true,
      then: Joi.required(),
      otherwise: Joi.optional(),
    }),
  shiftManagement: Joi.boolean().required(),
  loginTime: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .optional(),
  logoutTime: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .optional(),

  leave_type: Joi.string().optional(),

  breakTime: Joi.number().integer().min(0).optional(),
  workMode: Joi.array().items(Joi.string()).required(),
  prefix: Joi.string().optional().allow("", null),
  leave_staging: Joi.boolean().required().messages({
    'any.required': '"leave_staging" is required',
  }),
});

const createOrganizationPtax = Joi.object({
  ptax_ec_code: Joi.string().when('status', {
    is: true,
    then: Joi.string().min(3).max(50).required(),
    otherwise: Joi.allow("").optional()
  }),
  ptax_rc_code: Joi.string().when('status', {
    is: true,
    then: Joi.string().min(3).max(50).required(),
    otherwise: Joi.allow("").optional()
  }),
  financial_year: Joi.when('status', {
    is: true,
    then: Joi.number().integer().required(),
    otherwise: Joi.allow(null).optional()
  }),
  state: Joi.when('status', {
    is: true,
    then: Joi.number().integer().required(),
    otherwise: Joi.allow(null).optional()
  }),
  status: Joi.boolean().required(),
}).unknown(true);

const createOrganizationBank = Joi.object({
  bank_name: Joi.string().required(),
  account_no: Joi.string().alphanum().min(6).max(20).required(), // Customize length as needed
  ifsc_no: Joi.string()
    .pattern(/^[A-Z]{4}0[A-Z0-9]{6}$/)
    .required(), // IFSC: 4 letters, '0', then 6 alphanumeric characters
  account_type: Joi.string().valid('current', 'savings').required(), // Specify valid types
  is_primary: Joi.boolean().required(),
  branch_name: Joi.string().min(3).max(300).required(),
  is_force_primary: Joi.boolean().optional()
});



const createOrganizationAdminSchema = Joi.object({
  org_name: Joi.string().pattern(/^[a-zA-Z0-9\s&.,-]+$/).required(),
  landline: Joi.string()
    .pattern(/^(0[- ]?)?(\(\d{3}\)|\d{3})[- ]?\d{3}[- ]?\d{4}$/).allow("")
    .optional(),
  phone: Joi.number()
    .integer()
    .required()
    .custom((value, helpers) => {
      if (!/^[6-9][0-9]{9}$/.test(value.toString())) {
        return helpers.error('any.invalid');
      }
      return value;
    }),
  email: Joi.string().email().required(),
  domain_name: Joi.string().min(3).max(50).required(),
  tan_no: Joi.string().min(10).max(10).allow("").optional(),
  pan: Joi.string().min(10).max(10).allow("").optional(),
  industry_type: Joi.string().min(2).max(50).allow("").optional(),
  registration_type: Joi.string().min(2).max(100).required(),
  domain_authorization: Joi.number().integer().allow("").optional(),
  date_of_org: Joi.date().allow("").optional(),
  payment_type: Joi.string().min(2).max(100).allow("").required(),
  // wages_type: Joi.string()
  //   .min(2)
  //   .max(100).allow("")
  //   .when('payment_type', { is: 'wages', then: Joi.required(), otherwise: Joi.optional() }),
  address: Joi.string().min(5).max(500).allow("").optional(),
  locality: Joi.string().min(2).max(300).allow("").optional(),
  city: Joi.string().min(3).max(300).allow("").optional(),
  state: Joi.number().integer().min(1).allow("").optional(),
  country: Joi.string().min(3).max(100).allow("").optional(),
  pincode: Joi.string()
    .min(6)
    .max(6).allow("")
    .pattern(/^\d{6}$/)
    .optional(),
  landmark: Joi.string().min(3).max(300).allow("").optional(),
  logo: Joi.optional(),
  password: Joi.string().required(),
  first_name: Joi.string().required(),
  last_name: Joi.string().required(),
});

const organizationLeavePolicySchema = Joi.object({
  leave_type_id: Joi.number().integer().min(1).required(),
  leave_days: Joi.number().integer().min(1).required(),
  unuse_leave: Joi.string().valid('carried_forward', 'forfeited').required(),
  cf_limit: Joi.number().integer().allow("", null).optional(),
  for_emp: Joi.string().valid('full_time', 'part_time', 'probationary', 'contractual').required(),
})

const organizationWeeklyHolidaySchema = Joi.object({
  days: Joi.number().valid(
    1, 2, 3, 4, 5, 6, 7
  ).required(),
  repeat: Joi.string().valid(
    'every_week',
    'only_first_week',
    'only_second_week',
    'only_third_week',
    'only_forth_week',
    'only_fifth_week',
    'first_&_third_week',
    'second_&_forth_week'
  ).required(),
})

module.exports = {
  validateCreateOrganization: validateSchema(createOrganizationSchema),
  validateCreateOwnership: validateSchema(createOwnershipSchema),
  validateCreateOrganizationBranch: validateSchema(createOrganizationBranchSchema),
  validateUpdateOrganizationBranch: validateSchema(updateOrganizationBranchSchema),
  validateCreateOrganizationBenefit: validateSchema(createOrganizationBenefitSchema),
  validateCreateOrganizationPtax: validateSchema(createOrganizationPtax),
  validateCreateOrganizationBank: validateSchema(createOrganizationBank),
  validateCreateOrganizationAdminSchema: validateSchema(createOrganizationAdminSchema),
  validateOrganizationLeavePolicy: validateSchema(organizationLeavePolicySchema),
  validateOrganizationWeeklyHolidaySchema: validateSchema(organizationWeeklyHolidaySchema)
};
