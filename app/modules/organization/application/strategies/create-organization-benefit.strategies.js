const { validateCreateOrganizationBenefit } = require('../../schemas/organization.schema');

class CreateOrganizationBenefitUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(benefitData, userData) {
    let validatedData = validateCreateOrganizationBenefit(benefitData);
    const getBenefit = await this.organizationRepository.findOrganizationBenefitByOrgId(
      userData?.org_id
    );
    // console.log(getBenefit.benefit_id,"getBenefit");
    if (!validatedData?.isNoticePeriod) {
      validatedData = { ...validatedData, noticeDays: null }
    }
    if (!validatedData?.employmentType.includes("provision_period")) {
      validatedData = { ...validatedData, provisionDays: null }
    }

    if (!getBenefit) {
      await this.organizationRepository.createOrganizationBenefit({ ...validatedData, org_id: userData?.org_id });
      return 'created';
    }

    delete validatedData.prefix;
    await this.organizationRepository.updateOrganizationBenefit(validatedData, userData?.org_id, getBenefit.benefit_id);
    return 'updated';
  }
}

module.exports = CreateOrganizationBenefitUseCase;
