const HolidayFactory = require('../factories/holiday.factory');

class GetOneHolidayStrategies {
  constructor(holidayRepository) {
    this.holidayRepository = holidayRepository;
  }

  async execute(holidayId, queryParams) {
    const holiday = await this.holidayRepository.findAll(holidayId, queryParams);
    const toObject = HolidayFactory.toArrayObject(holiday);

    return toObject;
  }
}

module.exports = GetOneHolidayStrategies;
