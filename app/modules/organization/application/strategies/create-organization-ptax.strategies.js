const OrganizationFactory = require('../factories/organization.factory');
const { validateCreateOrganizationPtax } = require('../../schemas/organization.schema');

class CreateOrganizationPtaxUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(ptaxData, userData) {
    // Request validation
    const validatedData = validateCreateOrganizationPtax(ptaxData); // Will throw an error if validation fails
    validatedData.financial_year = validatedData?.financial_year || null;
    validatedData.state = validatedData?.state || null;

    // Find organization ptax
    const findOrgPtax = await this.organizationRepository.findOrganizationPtax(userData?.org_id);

    // check organization ptax is exist or not
    if (findOrgPtax) {
      const updateOrganizationPtax = await this.organizationRepository.updateOrganizationPtax(
        validatedData,
        findOrgPtax?.org_ptax_id,
        userData
      );

      const formObject = OrganizationFactory.toObjectOrgPtax(updateOrganizationPtax);
      return { data: formObject?.org_ptaxs, method: 'update' };
    }
    // Update request array of organization ptax
    validatedData.org_id = userData.org_id;

    // add organization ptax data
    const createOrganizationPtax =
      await this.organizationRepository.createOrganizationPatx(validatedData);

      console.log(createOrganizationPtax);
      
    const formObject = OrganizationFactory.toObjectOrgPtax(createOrganizationPtax);
    return { data: formObject, method: 'create' };
  }
}

module.exports = CreateOrganizationPtaxUseCase;
