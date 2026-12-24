const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const eighteenYearsAgo = new Date();
eighteenYearsAgo.setFullYear(eighteenYearsAgo.getFullYear() - 18);

const createEmployeeSchema = Joi.object({
  employee_code: Joi.string().allow("").optional(),
  full_name: Joi.string().pattern(/^[A-Za-z\s]+$/).min(3).max(100).optional(),
  first_name: Joi.string().min(3).max(255).required().messages({
    "string.empty": "Employee first name is required.",
    "string.min": "Employee first name must be at least 3 characters.",
    "string.max": "Employee first name must not exceed 255 characters.",
    "any.required": "Employee first name is required.",
  }),
  last_name: Joi.string().min(3).max(255).required().messages({
    "string.empty": "Employee last name is required.",
    "string.min": "Employee last name must be at least 3 characters.",
    "string.max": "Employee last name must not exceed 255 characters.",
    "any.required": "Employee last name is required.",
  }),
  phone: Joi.number()
    .integer()
    .required()
    .custom((value, helpers) => {
      const trimmedValue = value.toString().trim(); // Trim spaces from the value

      if (trimmedValue === "") {
        return helpers.error("any.required"); // If trimmed value is empty, throw required error
      } else {
        if (!/^[6-9][0-9]{9}$/.test(trimmedValue)) {
          return helpers.error("any.invalid"); // Validate the phone number format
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
  alternative_phone: Joi.string()
    .pattern(/^[6-9][0-9]{9}$/)
    .allow("", null)
    .messages({
      "string.pattern.base":
        "Alternative phone number must be a valid 10-digit number starting with 6-9.",
    }),
  shifts: Joi.string().optional().messages({
    "string.empty": "shifts is required.",
    "any.required": "shifts is required.",
  }),
  salary_type: Joi.string()
    .valid('salary', 'wages')
    // .required()
    // .messages({ 'any.required': 'Salary Type is required.' })
    .allow("", null),

  email: Joi.string()
    .optional()
    .allow("", null)
    .email({ tlds: { allow: false } }) // Disables TLD validation
    // .required()
    .messages({
      "string.email": "Invalid email format.",
      "string.empty": "Email is required.",
    }),
  personal_email: Joi.string()
    .optional()
    .email({ tlds: { allow: false } }) // Disables TLD validation
    .allow("", null)
    .messages({
      "string.email": "Invalid email format.",
      "string.empty": "Email is required.",
    }),
  // employment_status: Joi.string().optional().messages({
  //   "string.pattern.base": "Employment status is required.",

  //   "string.base": "Employment status is required.",
  //   "string.empty": "Employment status is required.",
  // }),
  employment_type: Joi.string()
    .required()
    .valid('full_time', 'part_time', 'probationary', 'contractual')
    .messages({
      "string.pattern.base": "Branch is required.",

      "string.base": "Branch is required.",
      "string.empty": "Branch is required.",
    }),

  provision_period_days: Joi.string().optional().messages({
    "any.required":
      "Provision period days are required when employment type is 'fulltime' and status is 'provisionperiod'.",
    "string.base": "Provision period days must be a valid string.",

    "string.empty": "Provision period days is required.",
  }),

  contract_end: Joi.date().optional().messages({
    "date.base": "Contract end Date must be a valid date.",
    "any.required": "Contract end Date is required.",
  }),
  contract_start: Joi.date().optional().messages({
    "date.base": "Contract end Date must be a valid date.",
    "any.required": "Contract end Date is required.",
  }),
  // contract_amount: Joi.number().messages({
  //   "string.pattern.base": "Contract amount must be a valid number.",
  // }),
  branch_id: Joi.number().required().messages({
    "string.pattern.base": "Branch is required.",

    "string.base": "Branch is required.",
    "string.empty": "Branch is required.",
  }),
  department_id: Joi.number()
    // .required()
    .optional()
    .allow("", null)
    .messages({
      "string.pattern.base": "department is required.",

      "string.base": "department is required.",
      "string.empty": "department is required.",
    }),
  designation_id: Joi.number()
    // .required()
    .optional()
    .allow("", null)
    .messages({
      "string.base": "Designation is required.",
      "string.empty": "Designation is required.",
      "string.pattern.base": "Designation is required.",
    }),
  date_of_birth: Joi.date().required().messages({
    "date.base": "Date of birth must be a valid date.",
    "any.required": "Date of birth is required.",
  }),
  gender: Joi.string().valid("male", "female", "other").required().messages({
    "string.empty": "gender is required.",
    "any.required": "gender is required.",
  }),
  blood_group: Joi.string()
    .valid("A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-", "other")
    .allow("", null)
    .optional()
    .messages({
      "string.empty": "Blood group cannot be an empty string.",
      "any.only": "Invalid blood group.",
    }),

  marital_status: Joi.string()
    .valid("single", "married", "divorced", "widowed", "")
    .allow(""),
  // .optional(),
  join_date: Joi.date().required().messages({
    "date.base": "Holiday Date must be a valid date.",
    "any.required": "Holiday Date is required.",
  }),
  status: Joi.string().allow("").optional(),
  is_new_hire: Joi.boolean().allow("").optional(),
  guardian_name: Joi.string().allow("").optional(),
  guardian_relationship: Joi.string().allow("").optional(),
  is_same_permanent: Joi.boolean().required(),
  // personal_email: Joi.string().optional(),
  shift_type: Joi.string().optional().allow(null),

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
  permanent_state: Joi.number().integer()
    // .required()
    .optional()
    .allow("", null)
    .messages({
      "number.base": "State must be a valid number.",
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
  permanent_landmark: Joi.string().allow("", null).optional(),
  present_address: Joi.string().min(3).max(500)
    // .required()
    .optional()
    .allow("", null)
    .messages({
      // "string.empty": "Address is required.",
      // "any.invalid": "Address is required.",

      "string.min": "Address must be at least 3 characters.",
      "string.max": "Address must not exceed 500 characters.",
    }),
  present_city: Joi.string().min(2).max(300)
    // .required()
    .optional()
    .allow(null, "")
    .messages({
      // "string.empty": "City is required.",
      // "any.invalid": "City is required.",

      "string.min": "City must be at least 2 characters.",
      "string.max": "City must not exceed 300 characters.",
    }),
  present_state: Joi.number().integer()
    // .required()
    .optional()
    .allow("", null)
    .messages({
      "number.base": "State must be a valid number.",
      "any.required": "State is required.",
    }),
  present_country: Joi.string().min(3).max(100)
    // .required()
    .optional()
    .allow("", null)
    .messages({
      "string.min": "Country must be at least 3 characters.",
      "string.max": "Country must not exceed 100 characters.",
      // "any.required": "Country is required.",
    }),
  present_pincode: Joi.string()
    .pattern(/^\d{6}$/)
    // .required()
    .optional()
    .allow("", null)
    .messages({
      // "string.empty": "Pincode is required.",
      // "any.required": "Pincode is required.",
      // "any.invalid": "Pincode is required.",

      "string.pattern.base": "Pincode must be exactly 6 digits.",
    }),

  present_landmark: Joi.string().allow("").optional(),
})
  .when(Joi.object({ is_same_permanent: true }).unknown(), {
    then: Joi.object({
      present_address: Joi.string().allow("", null),
      present_city: Joi.string().allow("", null),
      present_state: Joi.number().allow("", null),
      present_country: Joi.string().allow("", null),
      present_pincode: Joi.string().allow("", null),
    }),
  })
  .when(Joi.object({ employment_type: "full_time" }).unknown(), {
    then: Joi.object({
      contract_end: Joi.date().allow("", null),
      contract_start: Joi.date().allow("", null),
    }),
  })
  .when(Joi.object({ employment_type: "part_time" }).unknown(), {
    then: Joi.object({
      // employment_status: Joi.string().allow("", null),
      contract_end: Joi.date().allow("", null),
      contract_start: Joi.date().allow("", null),
      provision_period_days: Joi.string().allow("", null),
    }),
  })
  .when(Joi.object({ employment_type: "contractual" }).unknown(), {
    then: Joi.object({
      // employment_status: Joi.string().allow("", null),
      provision_period_days: Joi.string().allow("", null),
    }),
  })
  // .when(Joi.object({ employment_status: "provisionperiod" }).unknown(), {
  //   then: Joi.object({
  //     // provision_period_days:Joi.string().allow("",null)
  //   }),
  // })
  .when(Joi.object({ employment_type: "full_time" }).unknown(), {
    then: Joi.object({
      provision_period_days: Joi.string().allow("", null),
    }),

  });

const updateEmployeeSchema = Joi.object({
  employee_code: Joi.string().allow("").optional(),
  full_name: Joi.string().pattern(/^[A-Za-z\s]+$/).min(3).max(100).optional(),
  first_name: Joi.string().min(3).max(255).optional().messages({
    "string.empty": "Employee first name is required.",
    "string.min": "Employee first name must be at least 3 characters.",
    "string.max": "Employee first name must not exceed 255 characters.",
    "any.required": "Employee first name is required.",
  }),
  last_name: Joi.string().min(3).max(255).optional().messages({
    "string.empty": "Employee last name is required.",
    "string.min": "Employee last name must be at least 3 characters.",
    "string.max": "Employee last name must not exceed 255 characters.",
    "any.required": "Employee last name is required.",
  }),
  phone: Joi.number()
    .integer()
    .optional()
    .custom((value, helpers) => {
      const trimmedValue = value.toString().trim(); // Trim spaces from the value

      if (trimmedValue === "") {
        return helpers.error("any.required"); // If trimmed value is empty, throw required error
      } else {
        if (!/^[6-9][0-9]{9}$/.test(trimmedValue)) {
          return helpers.error("any.invalid"); // Validate the phone number format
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
  alternative_phone: Joi.string()
    .pattern(/^[6-9][0-9]{9}$/)
    .allow("")
    .messages({
      "string.pattern.base":
        "Alternative phone number must be a valid 10-digit number starting with 6-9.",
    }),
  shifts: Joi.string().optional().messages({
    "string.empty": "shifts is required.",
    "any.required": "shifts is required.",
  }),
  salary_type: Joi.string()
    .valid('salary', 'wages')
    // .required()
    // .messages({ 'any.required': 'Salary Type is required.' })
    .allow("", null),
  email: Joi.string()
    .email({ tlds: { allow: false } }) // Disables TLD validation
    .optional()
    .allow("", null)
    .messages({
      "string.email": "Invalid email format.",
      "string.empty": "Email is required.",
    }),
  personal_email: Joi.string()
    .optional()
    .email({ tlds: { allow: false } }) // Disables TLD validation
    .allow("", null)
    .messages({
      "string.email": "Invalid email format.",
      "string.empty": "Email is required.",
    }),
  // employment_status: Joi.string().optional().messages({
  //   "string.pattern.base": "Employment status is required.",

  //   "string.base": "Employment status is required.",
  //   "string.empty": "Employment status is required.",
  // }),
  employment_type: Joi.string()
    .valid('full_time', 'part_time', 'probationary', 'contractual')
    .optional()
    .messages({
      "string.pattern.base": "Branch is required.",

      "string.base": "Branch is required.",
      "string.empty": "Branch is required.",
    }),

  provision_period_days: Joi.string().optional().messages({
    "any.required":
      "Provision period days are required when employment type is 'fulltime' and status is 'provisionperiod'.",
    "string.base": "Provision period days must be a valid string.",

    "string.empty": "Provision period days is required.",
  }),

  contract_end: Joi.date().optional().messages({
    "date.base": "Contract end Date must be a valid date.",
    "any.required": "Contract end Date is required.",
  }),
  contract_start: Joi.date().optional().messages({
    "date.base": "Contract end Date must be a valid date.",
    "any.required": "Contract end Date is required.",
  }),
  // contract_amount: Joi.number().messages({
  //   "string.pattern.base": "Contract amount must be a valid number.",
  // }),
  branch_id: Joi.number().optional().messages({
    "string.pattern.base": "Branch is required.",

    "string.base": "Branch is required.",
    "string.empty": "Branch is required.",
  }),
  department_id: Joi.number()
    // .required()
    .optional()
    .allow("", null)
    .messages({
      "string.pattern.base": "department is required.",

      "string.base": "department is required.",
      "string.empty": "department is required.",
    }),
  designation_id: Joi.number()
    // .required()
    .optional()
    .allow("", null)
    .messages({
      "string.base": "Designation is required.",
      "string.empty": "Designation is required.",
      "string.pattern.base": "Designation is required.",
    }),
  date_of_birth: Joi.date().optional().messages({
    "date.base": "Date of birth must be a valid date.",
    "any.required": "Date of birth is required.",
  }),
  gender: Joi.string().valid("male", "female", "other").optional().messages({
    "string.empty": "gender is required.",
    "any.required": "gender is required.",
  }),
  blood_group: Joi.string()
    .valid("A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-", "other")
    .allow("", null)
    .optional()
    .messages({
      "string.empty": "Blood group cannot be an empty string.",
      "any.only": "Invalid blood group.",
    }),
  marital_status: Joi.string()
    .valid("single", "married", "divorced", "widowed", "")
    .allow("", null)
    .optional(),
  join_date: Joi.date().optional().messages({
    "date.base": "Holiday Date must be a valid date.",
    "any.required": "Holiday Date is required.",
  }),
  status: Joi.string().allow("").optional(),
  is_new_hire: Joi.boolean().allow("").optional(),
  guardian_name: Joi.string().allow("").optional(),
  guardian_relationship: Joi.string().allow("").optional(),
  is_same_permanent: Joi.boolean().optional(),
  // personal_email: Joi.string().allow(null, "").optional(),
  shift_type: Joi.string().optional().allow(null),

  permanent_address: Joi.string().min(3).max(500).optional().allow("", null).messages({
    "string.empty": "Address is required.",
    "any.required": "Address is required.",
    "any.invalid": "Address is required.",

    "string.min": "Address must be at least 3 characters.",
    "string.max": "Address must not exceed 500 characters.",
  }),
  permanent_city: Joi.string().min(2).max(300).optional().allow("", null).messages({
    "string.empty": "City is required.",
    "any.required": "City is required.",
    "any.invalid": "City is required.",

    "string.min": "City must be at least 2 characters.",
    "string.max": "City must not exceed 300 characters.",
  }),
  permanent_state: Joi.number().integer()
    // .required()
    .optional()
    .allow("", null)
    .messages({
      "number.base": "State must be a valid number.",
    }),
  permanent_country: Joi.string().min(3).max(100).optional().allow("", null).messages({
    "string.min": "Country must be at least 3 characters.",
    "string.max": "Country must not exceed 100 characters.",
    "any.required": "Country is required.",
  }),
  permanent_pincode: Joi.string()
    .pattern(/^\d{6}$/)
    .optional()
    .allow("", null)
    .messages({
      "string.empty": "Pincode is required.",
      "any.required": "Pincode is required.",
      "any.invalid": "Pincode is required.",

      "string.pattern.base": "Pincode must be exactly 6 digits.",
    }),
  permanent_landmark: Joi.string().allow("", null).optional(),
  present_address: Joi.string().min(3).max(500).optional().allow("", null).messages({
    "string.empty": "Address is required.",
    "any.required": "Address is required.",
    "any.invalid": "Address is required.",

    "string.min": "Address must be at least 3 characters.",
    "string.max": "Address must not exceed 500 characters.",
  }),
  present_city: Joi.string().min(2).max(300).optional().allow("", null).messages({
    "string.empty": "City is required.",
    "any.required": "City is required.",
    "any.invalid": "City is required.",

    "string.min": "City must be at least 2 characters.",
    "string.max": "City must not exceed 300 characters.",
  }),
  present_state: Joi.number().integer()
    // .required()
    .optional()
    .allow("", null)
    .messages({
      "number.base": "State must be a valid number.",
      "any.required": "State is required.",
    }),
  present_country: Joi.string().min(3).max(100).optional().allow("", null).messages({
    "string.min": "Country must be at least 3 characters.",
    "string.max": "Country must not exceed 100 characters.",
    "any.required": "Country is required.",
  }),
  present_pincode: Joi.string()
    .pattern(/^\d{6}$/)
    .optional()
    .allow("", null)
    .messages({
      "string.empty": "Pincode is required.",
      "any.required": "Pincode is required.",
      "any.invalid": "Pincode is required.",

      "string.pattern.base": "Pincode must be exactly 6 digits.",
    }),

  present_landmark: Joi.string().allow("", null).optional(),
})
  .when(Joi.object({ is_same_permanent: true }).unknown(), {
    then: Joi.object({
      present_address: Joi.string().allow("", null),
      present_city: Joi.string().allow("", null),
      present_state: Joi.number().allow("", null),
      present_country: Joi.string().allow("", null),
      present_pincode: Joi.string().allow("", null),
    }),
  })
  .when(Joi.object({ employment_type: "full_time" }).unknown(), {
    then: Joi.object({
      contract_end: Joi.date().allow("", null),
      contract_start: Joi.date().allow("", null),
    }),
  })
  .when(Joi.object({ employment_type: "part_time" }).unknown(), {
    then: Joi.object({
      // employment_status: Joi.string().allow("", null),
      contract_end: Joi.date().allow("", null),
      contract_start: Joi.date().allow("", null),
      provision_period_days: Joi.string().allow("", null),
    }),
  })
  .when(Joi.object({ employment_type: "contractual" }).unknown(), {
    then: Joi.object({
      // employment_status: Joi.string().allow("", null),
      provision_period_days: Joi.string().allow("", null),
    }),
  })
  // .when(Joi.object({ employment_status: "provisionperiod" }).unknown(), {
  //   then: Joi.object({
  //     // provision_period_days:Joi.string().allow("",null)
  //   }),
  // })
  .when(Joi.object({ employment_type: "full_time" }).unknown(), {
    then: Joi.object({
      provision_period_days: Joi.string().allow("", null),
    }),

  });

// Custom function to strip the time portion and keep only the date
const stripTime = (dateString) => {
  const date = new Date(dateString);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
};

const applyLeave = Joi.object({
  apply_leave: Joi.array()
    .items(
      Joi.object({
        leave_type_id: Joi.number().integer().greater(0).required(),
        start_date: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).required(),  // Date string validation
        end_date: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).required(),    // Date string validation
      })
    )
    .custom((value, helpers) => {
      const currentYear = new Date().getFullYear();

      for (let i = 0; i < value.length; i++) {
        const startDate = stripTime(value[i].start_date).getTime();
        const endDate = stripTime(value[i].end_date).getTime();

        // Check that end_date is greater than or equal to start_date
        if (endDate < startDate) {
          return helpers.message(
            `The "end_date" of object at index ${i} must be greater than or equal to the "start_date"`
          );
        }

        // Check that dates are within the current year and next year
        const startYear = new Date(value[i].start_date).getFullYear();
        const endYear = new Date(value[i].end_date).getFullYear();
        if (
          startYear < currentYear ||
          startYear > currentYear + 1 ||
          endYear < currentYear ||
          endYear > currentYear + 1
        ) {
          return helpers.message(
            `Dates in the object at index ${i} must be within the current year (${currentYear}) or next year (${currentYear + 1})`
          );
        }

        // Cross-object comparison: ensure the start_date of the current object is greater than the end_date of the previous object
        if (i > 0) {
          const prevEndDate = stripTime(value[i - 1].end_date).getTime();
          if (startDate <= prevEndDate) {
            return helpers.message(
              `The "start_date" of object at index ${i} must be greater than the "end_date" of the object at index ${i - 1}`
            );
          }
        }
      }
      return value;
    }, "Cross-Object Date Validation")
    .min(1)
    .required()
});

const approvedApplyLeave = Joi.object({
  status: Joi.string().valid('pending', 'approved', 'rejected').required(),
  apply_leave: Joi.when('status', {
    is: 'rejected',
    then: Joi.string().optional().allow(""), // Allow empty array or null
    otherwise: Joi.array()
      .items(
        Joi.object({
          leave_type_id: Joi.number().integer().greater(0).required(),
          start_date: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).required(),  // Date string validation
          end_date: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).required(),    // Date string validation
        })
      )
      .custom((value, helpers) => {
        const currentYear = new Date().getFullYear();

        for (let i = 0; i < value.length; i++) {
          const startDate = stripTime(value[i].start_date).getTime();
          const endDate = stripTime(value[i].end_date).getTime();

          // Check that end_date is greater than or equal to start_date
          if (endDate < startDate) {
            return helpers.message(
              `The "end_date" of object at index ${i} must be greater than or equal to the "start_date"`
            );
          }

          // Check that dates are within the current year and next year
          const startYear = new Date(value[i].start_date).getFullYear();
          const endYear = new Date(value[i].end_date).getFullYear();
          if (
            startYear < currentYear ||
            startYear > currentYear + 1 ||
            endYear < currentYear ||
            endYear > currentYear + 1
          ) {
            return helpers.message(
              `Dates in the object at index ${i} must be within the current year (${currentYear}) or next year (${currentYear + 1})`
            );
          }

          // Cross-object comparison: ensure the start_date of the current object is greater than the end_date of the previous object
          if (i > 0) {
            const prevEndDate = stripTime(value[i - 1].end_date).getTime();
            if (startDate <= prevEndDate) {
              return helpers.message(
                `The "start_date" of object at index ${i} must be greater than the "end_date" of the object at index ${i - 1}`
              );
            }
          }
        }
        return value;
      }, "Cross-Object Date Validation")
      .min(1)
      .required(),
  }),
  reason: Joi.string().when('status', {
    is: 'rejected',
    then: Joi.required(),
    otherwise: Joi.optional().allow(""),
  }),
});


module.exports = {
  validateCreateEmployee: validateSchema(createEmployeeSchema),
  validateUpdateEmployee: validateSchema(updateEmployeeSchema),
  validateApplyLeave: validateSchema(applyLeave),
  validateApprovedApplyLeave: validateSchema(approvedApplyLeave)
};