class Holiday {
  constructor({ org_id, holidayDate, holidayName, holidayType }) {
    this.org_id = org_id;
    this.holiday_date = holidayDate;
    this.holiday_name = holidayName;
    this.holiday_type = holidayType;
    this.created_at = new Date().toISOString();
    this.updated_at = new Date().toISOString();
  }
}

module.exports = Holiday;
