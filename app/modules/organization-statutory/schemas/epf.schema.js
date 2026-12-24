const Joi = require('joi');
const { validateSchema } = require('../../../shared/utils/validation.util');

const createEpfMasterSchema = Joi.object({
  epfOrganizationIsDisabled: Joi.boolean().required(),
  // epfOrganizationNumber: Joi.string().when('epfOrganizationIsDisabled', {
  //   is: true,
  //   then: Joi.string().pattern(/^[a-zA-Z0-9\s-]+$/).length(22).required(),
  //   otherwise: Joi.allow("").optional()
  // }),
  epfOrganizationNumber: Joi.string().when('epfOrganizationIsDisabled', {
    is: true,
    then: Joi.string()
      .pattern(/^[a-zA-Z0-9\s-]+$/)
      .min(15)
      .max(22)
      .required(),
    otherwise: Joi.allow("").optional()
  }),
  epfOrganizationStatus: Joi.string().when('epfOrganizationIsDisabled', {
    is: true,
    then: Joi.required(),
    otherwise: Joi.allow("").optional()
  }),
  epfOrganizationCoverageDate: Joi.date().when('epfOrganizationIsDisabled', {
    is: true,
    then: Joi.required(),
    otherwise: Joi.allow("").optional()
  }),
  epfOrganizationEmployeeContribution: Joi.string().when('epfOrganizationIsDisabled', {
    is: true,
    then: Joi.valid('restrict_contribution', 'unrestricted_contribution').required(),
    otherwise: Joi.allow("").optional()
  }),
  epfOrganizationEmployerContribution: Joi.string().when('epfOrganizationIsDisabled', {
    is: true,
    then: Joi.valid('restrict_contribution', 'unrestricted_contribution').required(),
    otherwise: Joi.allow("").optional()
  }),
  epfOrganizationOffice: Joi.string().allow("").optional(),
  epfOrganizationAddress: Joi.string().allow("").optional(),
  epfOrganizationCity: Joi.string().allow("").optional(),
  epfOrganizationState: Joi.number().integer().allow("").optional(),
  epfOrganizationCountry: Joi.string().allow("").optional(),
  epfOrganizationPinCode: Joi.string().allow("").optional(),
  epfOrganizationLocation: Joi.string().allow("").optional(),
  
}).unknown(true);

module.exports = {
  validateEpfMaster: validateSchema(createEpfMasterSchema),
};
