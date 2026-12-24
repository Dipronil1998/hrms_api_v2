// const HolidayFactory = require('../factories/holiday.factory');
const Holiday = require('../../entities/holiday.entity');
const { validateHoliday } = require('../../schemas/holiday.schema');

class CreateHolidayStrategies {
  constructor(adminRepository) {
    this.adminRepository = adminRepository;
  }

  async execute(holidayData) {
    const validate = validateHoliday(holidayData);
    const holiday = new Holiday(validate);
    
    const savedHoliday = await this.adminRepository.createHoliday(holiday);

    return savedHoliday;
  }
}

module.exports = CreateHolidayStrategies;
