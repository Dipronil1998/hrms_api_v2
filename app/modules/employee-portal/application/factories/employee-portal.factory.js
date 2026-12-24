const Holiday = require('../../entities/employee-portal.entity');

class HolidayFactory {
  static fromObject(obj) {
    return new Holiday(obj);
  }

  static toObject(holiday) {
    return {
      holidayId: holiday.holiday_id,
      orgId: holiday.org_id,
      holidayDate: holiday.holiday_date,
      holidayName: holiday.holiday_name,
      holidayType: holiday.holiday_type,
      created_at: holiday.created_at.toISOString(),
      updated_at: holiday.updated_at.toISOString(),
    };
  }

  static toArrayObject(holidays) {
    const { data, pagination } = holidays;

    const holidayArray = data.map((holiday) => ({
      holidayId: holiday.holiday_id,
      orgId: holiday.org_id,
      holidayDate: holiday.holiday_date,
      holidayName: holiday.holiday_name,
      holidayType: holiday.holiday_type,
      // created_at: holiday.created_at.toISOString(),
      // updated_at: holiday.updated_at.toISOString(),
    }));

    return {
      holidays: holidayArray,
      total: pagination,
    };
  }
}

module.exports = HolidayFactory;
