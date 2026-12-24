const OrganizationFactory = require('../factories/organization.factory');
const { validateOrganizationWeeklyHolidaySchema } = require('../../schemas/organization.schema');
const { CONFLICT } = require('../../../../shared/constants/status-codes.constant');

class UpdateOrgWeeklyHolidayUseCase {
  constructor(organizationRepository) {
    this.organizationRepository = organizationRepository;
  }

  async execute(weekoffData, userData, weekId) {
    let validatedData = validateOrganizationWeeklyHolidaySchema(weekoffData);
    validatedData.org_id = userData?.org_id;

    console.log(userData, "userData==", validatedData);
    // return


    const checkDuplicateWeeklyHoliday = await this.organizationRepository.findDuplicateWeeklyHolidayByOrgId(Number(validatedData.org_id), validatedData, Number(weekId));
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

    // create organization leave policy
    const savedOrganizationWeeklyHoliday = await this.organizationRepository.updateOrganizationWeeklyHoliday(validatedData, weekId);

    const formObject = OrganizationFactory.toObjectWeeklyHoliday(savedOrganizationWeeklyHoliday[0]);
    return formObject;
  }
}

module.exports = UpdateOrgWeeklyHolidayUseCase;