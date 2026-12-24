// const HolidayFactory = require('../factories/holiday.factory');

class GetOneHolidayStrategies {
    constructor(adminRepository) {
      this.adminRepository = adminRepository;
    }
  
    async execute(holidayId) {
      const holiday = await this.adminRepository.findOneHoliday(holidayId);
      
      return holiday;
    }
  }
  
  module.exports = GetOneHolidayStrategies;
  