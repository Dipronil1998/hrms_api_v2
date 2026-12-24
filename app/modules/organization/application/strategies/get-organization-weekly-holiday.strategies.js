const { NOT_FOUND } = require('../../../../shared/constants/status-codes.constant');
const OrganizationFactory = require('../factories/organization.factory');

class GetOrgWeeklyByIdUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(userData) {
    
    const orgWeeklydata = await this.organizationRepository.findOrganizationWeeklyHoliday(Number(userData?.org_id));

    if (!orgWeeklydata) {
      const error = new Error(`Organization weekly holiday info not found!`);
      error.statusCode = NOT_FOUND;
      throw error;
    }

    const formObject = OrganizationFactory.toObjectWeeklyHoliday(orgWeeklydata);

    return formObject;
  }
}

module.exports = GetOrgWeeklyByIdUseCase;