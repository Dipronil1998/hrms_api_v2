const { validateUpdateHoliday } = require('../../schemas/holiday.schema');
const Holiday = require('../../entities/holiday.entity');

class UpdateOneDesignationStrategies {
  constructor(holidayRepository) {
    this.holidayRepository = holidayRepository;
  }

  async execute(holidayData, holidayId) {
    let updateHoliday;
    const validate = validateUpdateHoliday(holidayData);

    const holidayDatas = new Holiday(validate);
    const findHoliday = await this.holidayRepository.findOne(holidayId);

    if (findHoliday) {
      // if (findHoliday?.org_id) {
      updateHoliday = await this.holidayRepository.update(holidayDatas, holidayId);
      // } else {
      //   throw new Error('You cannot update master holiday.');
      // }
    } else {
      throw new Error('Holiday not Found');
    }

    return updateHoliday;
  }
}

module.exports = UpdateOneDesignationStrategies;
