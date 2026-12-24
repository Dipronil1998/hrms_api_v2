// const HolidayFactory = require('../factories/holiday.factory');

class GetAllHolidayStrategies {
  constructor(adminRepository) {
    this.adminRepository = adminRepository;
  }

  async execute(queryParams) {
    const holiday = await this.adminRepository.findAllHoliday(queryParams);
    
    return holiday;
  }
}

module.exports = GetAllHolidayStrategies;
