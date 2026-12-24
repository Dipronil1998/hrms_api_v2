const HolidayFactory = require('../factories/holiday.factory');

class GetAllHolidayStrategies {
  constructor(holidayRepository) {
    this.holidayRepository = holidayRepository;
  }

  async execute(holidayId) {
    const holiday = await this.holidayRepository.findOne(holidayId);
    if (!holiday) {
      throw new Error('Holiday not Found');
    }
    const toObject = HolidayFactory.toObject(holiday);

    return toObject;
  }
}

module.exports = GetAllHolidayStrategies;
