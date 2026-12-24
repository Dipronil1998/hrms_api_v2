module.exports = {
  up: async (queryInterface) => {
    // 1. Basic Master Data

    // Days
    await queryInterface.bulkInsert(
      'days',
      [
        { day_name: 'Monday', day_short_name: 'MON', is_weekday: true },
        { day_name: 'Tuesday', day_short_name: 'TUE', is_weekday: true },
        { day_name: 'Wednesday', day_short_name: 'WED', is_weekday: true },
        { day_name: 'Thursday', day_short_name: 'THU', is_weekday: true },
        { day_name: 'Friday', day_short_name: 'FRI', is_weekday: true },
        { day_name: 'Saturday', day_short_name: 'SAT', is_weekday: false },
        { day_name: 'Sunday', day_short_name: 'SUN', is_weekday: false },
      ],
      {}
    );

    // Months
    await queryInterface.bulkInsert(
      'months',
      [
        { month_name: 'January', month_short_name: 'JAN', month_number: 1 },
        { month_name: 'February', month_short_name: 'FEB', month_number: 2 },
        { month_name: 'March', month_short_name: 'MAR', month_number: 3 },
        { month_name: 'April', month_short_name: 'APR', month_number: 4 },
        { month_name: 'May', month_short_name: 'MAY', month_number: 5 },
        { month_name: 'June', month_short_name: 'JUN', month_number: 6 },
        { month_name: 'July', month_short_name: 'JUL', month_number: 7 },
        { month_name: 'August', month_short_name: 'AUG', month_number: 8 },
        { month_name: 'September', month_short_name: 'SEP', month_number: 9 },
        { month_name: 'October', month_short_name: 'OCT', month_number: 10 },
        { month_name: 'November', month_short_name: 'NOV', month_number: 11 },
        { month_name: 'December', month_short_name: 'DEC', month_number: 12 },
      ],
      {}
    );

    // Weeks
    await queryInterface.bulkInsert(
      'weeks',
      Array.from({ length: 53 }, (_, i) => ({ week_number: i + 1 })),
      {}
    );

    // 2. India-specific Master Data

    // Indian States
    await queryInterface.bulkInsert(
      'indian_states',
      [
        {
          state_name: 'Maharashtra',
          state_code: 'MH',
          is_union_territory: false,
          capital_city: 'Mumbai',
        },
        {
          state_name: 'Karnataka',
          state_code: 'KA',
          is_union_territory: false,
          capital_city: 'Bengaluru',
        },
        {
          state_name: 'Tamil Nadu',
          state_code: 'TN',
          is_union_territory: false,
          capital_city: 'Chennai',
        },
        {
          state_name: 'Delhi',
          state_code: 'DL',
          is_union_territory: true,
          capital_city: 'New Delhi',
        },
        {
          state_name: 'West Bengal',
          state_code: 'WB',
          is_union_territory: false,
          capital_city: 'Kolkata',
        },
        {
          state_name: 'Gujarat',
          state_code: 'GJ',
          is_union_territory: false,
          capital_city: 'Gandhinagar',
        },
        {
          state_name: 'Uttar Pradesh',
          state_code: 'UP',
          is_union_territory: false,
          capital_city: 'Lucknow',
        },
        {
          state_name: 'Rajasthan',
          state_code: 'RJ',
          is_union_territory: false,
          capital_city: 'Jaipur',
        },
        {
          state_name: 'Punjab',
          state_code: 'PB',
          is_union_territory: false,
          capital_city: 'Chandigarh',
        },
        {
          state_name: 'Haryana',
          state_code: 'HR',
          is_union_territory: false,
          capital_city: 'Chandigarh',
        },
        {
          state_name: 'Kerala',
          state_code: 'KL',
          is_union_territory: false,
          capital_city: 'Thiruvananthapuram',
        },
        {
          state_name: 'Assam',
          state_code: 'AS',
          is_union_territory: false,
          capital_city: 'Dispur',
        },
        {
          state_name: 'Goa',
          state_code: 'GA',
          is_union_territory: false,
          capital_city: 'Panaji',
        },
        {
          state_name: 'Jammu and Kashmir',
          state_code: 'JK',
          is_union_territory: true,
          capital_city: 'Srinagar (Summer), Jammu (Winter)',
        },
        {
          state_name: 'Andhra Pradesh',
          state_code: 'AP',
          is_union_territory: false,
          capital_city: 'Amaravati',
        },
        {
          state_name: 'Telangana',
          state_code: 'TS',
          is_union_territory: false,
          capital_city: 'Hyderabad',
        },
        {
          state_name: 'Bihar',
          state_code: 'BR',
          is_union_territory: false,
          capital_city: 'Patna',
        },
        {
          state_name: 'Odisha',
          state_code: 'OD',
          is_union_territory: false,
          capital_city: 'Bhubaneswar',
        },
        {
          state_name: 'Madhya Pradesh',
          state_code: 'MP',
          is_union_territory: false,
          capital_city: 'Bhopal',
        },
        {
          state_name: 'Chhattisgarh',
          state_code: 'CG',
          is_union_territory: false,
          capital_city: 'Raipur',
        },
        {
          state_name: 'Himachal Pradesh',
          state_code: 'HP',
          is_union_territory: false,
          capital_city: 'Shimla',
        },
        {
          state_name: 'Uttarakhand',
          state_code: 'UK',
          is_union_territory: false,
          capital_city: 'Dehradun',
        },
        {
          state_name: 'Sikkim',
          state_code: 'SK',
          is_union_territory: false,
          capital_city: 'Gangtok',
        },
        {
          state_name: 'Puducherry',
          state_code: 'PY',
          is_union_territory: true,
          capital_city: 'Puducherry',
        },
        // Add more states as needed
      ],
      {}
    );

    // Indian Languages
    await queryInterface.bulkInsert(
      'indian_languages',
      [
        { language_name: 'Hindi', is_official: true },
        { language_name: 'English', is_official: true },
        { language_name: 'Bengali', is_official: false },
        { language_name: 'Marathi', is_official: false },
        { language_name: 'Telugu', is_official: false },
        { language_name: 'Tamil', is_official: false },
        // Add more languages as needed
      ],
      {}
    );

    // Indian Time Zones
    await queryInterface.bulkInsert(
      'indian_time_zones',
      [{ zone_name: 'India Standard Time', utc_offset: '+05:30' }],
      {}
    );

    // 3. HRMS-specific Master Data

    // Document Types
    await queryInterface.bulkInsert(
      'document_types',
      [
        { type_name: 'Aadhar Card', is_mandatory: true },
        { type_name: 'PAN Card', is_mandatory: true },
        { type_name: 'Passport', is_mandatory: false },
        { type_name: 'Driving License', is_mandatory: false },
        { type_name: 'Voter ID', is_mandatory: false },
        { type_name: 'Education Certificates', is_mandatory: true },
        { type_name: 'Experience Letters', is_mandatory: false },
      ],
      {}
    );

    // Skills
    await queryInterface.bulkInsert(
      'skills',
      [
        { skill_name: 'Java Programming', skill_type: 'Technical' },
        { skill_name: 'Python Programming', skill_type: 'Technical' },
        { skill_name: 'Project Management', skill_type: 'Soft Skill' },
        { skill_name: 'Communication', skill_type: 'Soft Skill' },
        { skill_name: 'Data Analysis', skill_type: 'Technical' },
        { skill_name: 'Leadership', skill_type: 'Soft Skill' },
        // Add more skills as needed
      ],
      {}
    );

    // HRMS Default Values
    await queryInterface.bulkInsert(
      'hrms_default_values',
      [
        {
          segment: 'Leave',
          category: 'Annual',
          key: 'CasualLeave',
          value: '12',
          data_type: 'number',
          description: 'Default annual casual leave',
        },
        {
          segment: 'Leave',
          category: 'Annual',
          key: 'SickLeave',
          value: '7',
          data_type: 'number',
          description: 'Default annual sick leave',
        },
        {
          segment: 'Payroll',
          category: 'Tax',
          key: 'TaxRate',
          value: '0.1',
          data_type: 'decimal',
          description: 'Default tax rate',
        },
        {
          segment: 'Attendance',
          category: 'WorkHours',
          key: 'DailyHours',
          value: '8',
          data_type: 'number',
          description: 'Default daily work hours',
        },
        // Add more default values as needed
      ],
      {}
    );

    // 4. Time-dependent Master Data

    // Financial Years
    const currentYear = new Date().getFullYear();
    await queryInterface.bulkInsert(
      'financial_years',
      Array.from({ length: 5 }, (_, i) => ({
        fy_start_date: `${currentYear + i}-04-01`,
        fy_end_date: `${currentYear + i + 1}-03-31`,
        fy_code: `FY${(currentYear + i).toString().slice(-2)}${(currentYear + i + 1).toString().slice(-2)}`,
      })),
      {}
    );

    // Bank Holidays (example for 2023, you may want to update this yearly)
    await queryInterface.bulkInsert(
      'bank_holidays',
      [
        { holiday_date: '2023-01-26', holiday_name: 'Republic Day', holiday_type: 'National' },
        { holiday_date: '2023-08-15', holiday_name: 'Independence Day', holiday_type: 'National' },
        { holiday_date: '2023-10-02', holiday_name: 'Gandhi Jayanti', holiday_type: 'National' },
        { holiday_date: '2023-12-25', holiday_name: 'Christmas', holiday_type: 'National' },
        // Add more holidays as needed
      ],
      {}
    );

    // Indian Festivals
    await queryInterface.bulkInsert(
      'indian_festivals',
      [
        { festival_name: 'Diwali', is_national_holiday: true, typical_month: 10 },
        { festival_name: 'Holi', is_national_holiday: true, typical_month: 3 },
        { festival_name: 'Independence Day', is_national_holiday: true, typical_month: 8 },
        { festival_name: 'Republic Day', is_national_holiday: true, typical_month: 1 },
        { festival_name: 'Gandhi Jayanti', is_national_holiday: true, typical_month: 10 },
        // Add more festivals as needed
      ],
      {}
    );
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('indian_festivals', null, {});
    await queryInterface.bulkDelete('bank_holidays', null, {});
    await queryInterface.bulkDelete('financial_years', null, {});
    await queryInterface.bulkDelete('hrms_default_values', null, {});
    await queryInterface.bulkDelete('skills', null, {});
    await queryInterface.bulkDelete('document_types', null, {});
    await queryInterface.bulkDelete('indian_time_zones', null, {});
    await queryInterface.bulkDelete('indian_languages', null, {});
    await queryInterface.bulkDelete('indian_states', null, {});
    await queryInterface.bulkDelete('weeks', null, {});
    await queryInterface.bulkDelete('months', null, {});
    await queryInterface.bulkDelete('days', null, {});
  },
};
