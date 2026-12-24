const OrganizationFactory = require('../factories/organization.factory');
const { validateOrganizationWeeklyHolidaySchema } = require('../../schemas/organization.schema');
const { CONFLICT } = require('../../../../shared/constants/status-codes.constant');

class CreateOrgWeeklyHolidayUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(weekoffData, userData) {
    let validatedData = validateOrganizationWeeklyHolidaySchema(weekoffData);
    validatedData.org_id = userData?.org_id;

    // return


    const checkDuplicateWeeklyHoliday = await this.organizationRepository.findDuplicateWeeklyHolidayByOrgId(Number(validatedData.org_id), validatedData);
    // console.log(userData, "userData==", validatedData, "checkDuplicateWeeklyHoliday", checkDuplicateWeeklyHoliday);
    // return
    if (checkDuplicateWeeklyHoliday) {
      const error = new Error(`This Weekly Leave already exist!`);
      error.statusCode = CONFLICT;
      throw error;
    }

    const checkDuplicateWeeklyHolidayInOrg = await this.organizationRepository.findAlreadyAddedHoliday(Number(validatedData.org_id));
    if (!checkDuplicateWeeklyHolidayInOrg?.leave_staging || checkDuplicateWeeklyHolidayInOrg?.organizations?.weekly_holidays.length > 0) {
      const error = new Error(`This Weekly Leave already set for employee Label!`);
      error.statusCode = CONFLICT;
      throw error;
    }
// return
    // create organization leave policy
    const savedOrganizationWeeklyHoliday = await this.organizationRepository.createOrganizationWeeklyHoliday(validatedData);

    const formObject = OrganizationFactory.toObjectWeeklyHoliday(savedOrganizationWeeklyHoliday);
    return formObject;
  }
}

module.exports = CreateOrgWeeklyHolidayUseCase;