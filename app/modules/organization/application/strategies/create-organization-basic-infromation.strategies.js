const OrganizationFactory = require('../factories/organization.factory');
const { validateCreateOrganization } = require('../../schemas/organization.schema');

class CreateOrganizationBasicInformationUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(organizationData, file, userData) {
    // Request validation
    const validatedData = validateCreateOrganization(organizationData); // Will throw an error if validation fails
    validatedData.date_of_org = validatedData?.date_of_org || null;
    validatedData.state = validatedData?.state || null;
    if (!validatedData.payment_type.includes("wages")) {
      validatedData.wages_type=null
      validatedData.wages_days=null
    }
    // add file
    if (file) {
      validatedData.logo = file?.key?.split("/")[1]
      validatedData.path = process.env.S3_BUCKET_URL + "assets/";
    }

    // Update request array of organization
    validatedData.domain_authorization = validatedData.domain_authorization === 1;

    // declear organization act
    const orgAct = validatedData?.act;

    // delete organization act from request
    delete validatedData.act;

    // update organization data
    const updateOrganization = await this.organizationRepository.updateOrganization(
      validatedData,
      userData
    );

    let getSavedAct = '';
    // check data updated or not
    if (updateOrganization) {
      // formating organization act data
      const orgActData = orgAct?.act_name
        .map((name, index) => {
          const regNo = orgAct?.reg_no[index];
          if (name || regNo) {
            return {
              org_id: userData?.org_id,
              act_name: name,
              reg_no: regNo,
            };
          }
          return null;
        })
        .filter(entry => entry !== null); // Filter out null entries

      if (Array.isArray(orgActData)) {
        // find organization act data
        const findOrgAct = await this.organizationRepository.findOrgActByOrgId(userData?.org_id);
        // check data is exist or not
        if (findOrgAct) {
          // delete previous organization act
          await this.organizationRepository.deleteOrgActByOrgId(userData?.org_id);
        }
        // add organization act
        const savedAct = await this.organizationRepository.createOrganizationAct(orgActData);
        if (savedAct) {
          getSavedAct = await this.organizationRepository.findOrgActByOrgId(userData?.org_id);
        }
      }
    }

    const formObject = OrganizationFactory.toObject(updateOrganization, getSavedAct);
    return formObject;
  }
}

module.exports = CreateOrganizationBasicInformationUseCase;
