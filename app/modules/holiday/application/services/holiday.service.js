const CreateHolidayUseCase = require('../strategies/create-holiday.strategies');
const GetAllHolidayUseCase = require('../strategies/list-holiday.strategies');
const FindOneHolidayUseCase = require('../strategies/find-holiday.strategies');
const DeleteOneHolidayUseCase = require('../strategies/delete-holiday.strategies');
const UpdateHolidayUseCase = require('../strategies/update-holiday.strategies');

class HolidayService {
  constructor({ holidayRepository }) {
    this.createHolidayUseCase = new CreateHolidayUseCase(holidayRepository);
    this.getAllHolidayUseCase = new GetAllHolidayUseCase(holidayRepository);
    this.findOneHolidayUseCase = new FindOneHolidayUseCase(holidayRepository);
    this.deleteOneHolidayUseCase = new DeleteOneHolidayUseCase(holidayRepository);
    this.updateHolidayUseCase = new UpdateHolidayUseCase(holidayRepository);
  }

  async createHoliday(holidayData) {
    return this.createHolidayUseCase.execute(holidayData);
  }

  async getAllHoliday(orgId, queryParams) {
    return this.getAllHolidayUseCase.execute(orgId, queryParams);
  }

  async getOneHoliday(holidayId) {
    return this.findOneHolidayUseCase.execute(holidayId);
  }

  async deleteOneHoliday(holidayId, orgId) {
    return this.deleteOneHolidayUseCase.execute(holidayId, orgId);
  }

  async updateHoliday(holidayData, holidayId) {
    return this.updateHolidayUseCase.execute(holidayData, holidayId);
  }
}

module.exports = HolidayService;
