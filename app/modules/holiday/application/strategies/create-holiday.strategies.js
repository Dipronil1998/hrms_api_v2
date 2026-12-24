const HolidayFactory = require('../factories/holiday.factory');
const Holiday = require('../../entities/holiday.entity');
const { validateHoliday } = require('../../schemas/holiday.schema');

class CreateHolidayStrategies {
  constructor(holidayRepository) {
    this.holidayRepository = holidayRepository;
  }

  async execute(holidayData) {
    const validate = validateHoliday(holidayData);
    const holiday = new Holiday(validate);
    const savedDesignation = await this.holidayRepository.create(holiday);
    const formObject = HolidayFactory.toObject(savedDesignation);

    return formObject;
  }
}

module.exports = CreateHolidayStrategies;
