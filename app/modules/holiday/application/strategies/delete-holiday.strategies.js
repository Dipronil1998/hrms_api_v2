// const HolidayFactory = require('../factories/holiday.factory');

class DeleteHolidayStrategies {
  constructor(holidayRepository) {
    this.holidayRepository = holidayRepository;
  }

  async execute(holidayId, orgId) {
    let holiday;
    const findHoliday = await this.holidayRepository.findOne(holidayId);
    if (findHoliday) {
      if (findHoliday?.org_id && findHoliday?.org_id === orgId) {
        holiday = await this.holidayRepository.delete(holidayId, orgId);
      } else {
        throw new Error('You cannot delete master holiday.');
      }
      
    }
    if (!holiday) {
      throw new Error('Holiday not Found');
    }
    return holiday;
  }
}

module.exports = DeleteHolidayStrategies;
