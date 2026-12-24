const { NOT_FOUND } = require('../../../../shared/constants/status-codes.constant');
const OrganizationFactory = require('../factories/organization.factory');

class GetAllOrgWeeklyHolidayUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(orgWeekId,userData) {
    console.log(orgWeekId,userData, "orgWeekId,userData");

    const orgWeeklydata = await this.organizationRepository.findOrganizationWeeklyHolidayById(Number(userData?.org_id), Number(orgWeekId));

    if (!orgWeeklydata) {
      const error = new Error(`Organization weekly holiday info not found!`);
      error.statusCode = NOT_FOUND;
      throw error;
    }

    const formObject = OrganizationFactory.toObjectWeeklyHoliday(orgWeeklydata);

    return formObject;
  }
}

module.exports = GetAllOrgWeeklyHolidayUseCase;