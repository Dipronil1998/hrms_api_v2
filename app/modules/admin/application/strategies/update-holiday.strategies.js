// const HolidayFactory = require('../factories/holiday.factory');
const Holiday = require('../../entities/holiday.entity');
const { validateHoliday} = require('../../schemas/holiday.schema');

class UpdateHolidayStrategies {
  constructor(adminRepository) {
    this.adminRepository = adminRepository;
  }

  async execute(holidayData, holidayId) {
    // const validate = validateHoliday(holidayData);
    const holiday = new Holiday(holidayData, holidayId);
    
    const savedHoliday = await this.adminRepository.updateHoliday(holiday, holidayId);

    return savedHoliday;
  }
}

module.exports = UpdateHolidayStrategies;
