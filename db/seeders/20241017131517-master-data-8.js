/* eslint-disable */
const { faker } = require('@faker-js/faker');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Fetch existing users and organizations
    const users = await queryInterface.sequelize.query(
      'SELECT users.user_id, employees.org_id FROM users JOIN employees ON users.user_id = employees.user_id',
      { type: queryInterface.sequelize.QueryTypes.SELECT }
    );
    const organizations = await queryInterface.sequelize.query('SELECT org_id FROM organizations', {
      type: queryInterface.sequelize.QueryTypes.SELECT,
    });

    // 1. Custom Report Templates
    const reportTemplates = await queryInterface.bulkInsert(
      'custom_report_templates',
      organizations.flatMap((org) => [
        {
          org_id: org.org_id,
          name: 'Employee Attendance Report',
          description: 'Monthly attendance report for all employees',
          report_type: 'attendance',
          columns: JSON.stringify([
            'employee_name',
            'department',
            'present_days',
            'absent_days',
            'leave_days',
          ]),
          filters: JSON.stringify({ date_range: 'last_month' }),
          sort_order: JSON.stringify({ employee_name: 'ASC' }),
          created_by: faker.helpers.arrayElement(users.filter((u) => u.org_id === org.org_id))
            .user_id,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          org_id: org.org_id,
          name: 'Salary Disbursement Report',
          description: 'Monthly salary disbursement details',
          report_type: 'payroll',
          columns: JSON.stringify([
            'employee_name',
            'department',
            'basic_salary',
            'allowances',
            'deductions',
            'net_salary',
          ]),
          filters: JSON.stringify({ date_range: 'last_month' }),
          sort_order: JSON.stringify({ net_salary: 'DESC' }),
          created_by: faker.helpers.arrayElement(users.filter((u) => u.org_id === org.org_id))
            .user_id,
          created_at: new Date(),
          updated_at: new Date(),
        },
      ]),
      { returning: true }
    );

    console.log(`Seeded ${reportTemplates.length} custom report templates`);

    // 2. Generated Custom Reports
    const generatedReports = await queryInterface.bulkInsert(
      'generated_custom_reports',
      reportTemplates.map((template) => ({
        org_id: template.org_id,
        template_id: template.template_id,
        generated_by: faker.helpers.arrayElement(users.filter((u) => u.org_id === template.org_id))
          .user_id,
        report_data: JSON.stringify({
          rows: Array.from({ length: 10 }, () => ({
            employee_name: faker.person.fullName(),
            department: faker.commerce.department(),
            present_days: faker.number.int({ min: 18, max: 22 }),
            absent_days: faker.number.int({ min: 0, max: 2 }),
            leave_days: faker.number.int({ min: 0, max: 2 }),
          })),
        }),
        generated_at: faker.date.recent(),
      })),
      { returning: true }
    );

    console.log(`Seeded ${generatedReports.length} generated custom reports`);

    // 3. User View Templates
    const viewTemplates = await queryInterface.bulkInsert(
      'user_view_templates',
      users.flatMap((user) => [
        {
          user_id: user.user_id,
          org_id: user.org_id,
          entity_type: 'employee',
          template_name: 'Employee List View',
          view_config: JSON.stringify({
            columns: [
              'employee_id',
              'first_name',
              'last_name',
              'email',
              'department',
              'designation',
            ],
            filters: { status: 'active' },
            sort_order: { last_name: 'ASC' },
          }),
          is_default: true,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          user_id: user.user_id,
          org_id: user.org_id,
          entity_type: 'leave_request',
          template_name: 'Leave Requests View',
          view_config: JSON.stringify({
            columns: ['employee_name', 'leave_type', 'start_date', 'end_date', 'status'],
            filters: { status: 'pending' },
            sort_order: { start_date: 'ASC' },
          }),
          is_default: true,
          created_at: new Date(),
          updated_at: new Date(),
        },
      ]),
      { returning: true }
    );

    console.log(`Seeded ${viewTemplates.length} user view templates`);

    // 4. User View Preferences
    const viewPreferences = await queryInterface.bulkInsert(
      'user_view_preferences',
      users.map((user) => ({
        user_id: user.user_id,
        entity_type: 'employee',
        default_template_id: viewTemplates.find(
          (t) => t.user_id === user.user_id && t.entity_type === 'employee'
        ).template_id,
        org_id: user.org_id,
        view_config: JSON.stringify({
          page_size: 20,
          default_sort: { last_name: 'ASC' },
        }),
        is_default: true,
        created_at: new Date(),
        updated_at: new Date(),
      })),
      { returning: true }
    );

    console.log(`Seeded ${viewPreferences.length} user view preferences`);

    // 5. User Active Views
    await queryInterface.bulkInsert(
      'user_active_views',
      users.map((user) => ({
        user_id: user.user_id,
        org_id: user.org_id,
        entity_type: 'employee',
        template_id: viewTemplates.find(
          (t) => t.user_id === user.user_id && t.entity_type === 'employee'
        ).template_id,
        created_at: new Date(),
        updated_at: new Date(),
      }))
    );

    console.log(`Seeded ${users.length} user active views`);

    // 6. User UI Preferences
    await queryInterface.bulkInsert(
      'user_ui_preferences',
      users.flatMap((user) => [
        {
          user_id: user.user_id,
          org_id: user.org_id,
          preference_type: 'theme',
          preference_value: JSON.stringify({ mode: faker.helpers.arrayElement(['light', 'dark']) }),
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          user_id: user.user_id,
          org_id: user.org_id,
          preference_type: 'dashboard_layout',
          preference_value: JSON.stringify({
            widgets: [
              'attendance_summary',
              'leave_requests',
              'upcoming_birthdays',
              'recent_announcements',
            ],
          }),
          created_at: new Date(),
          updated_at: new Date(),
        },
      ])
    );

    console.log(`Seeded ${users.length * 2} user UI preferences`);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('user_ui_preferences', null, {});
    await queryInterface.bulkDelete('user_active_views', null, {});
    await queryInterface.bulkDelete('user_view_preferences', null, {});
    await queryInterface.bulkDelete('user_view_templates', null, {});
    await queryInterface.bulkDelete('generated_custom_reports', null, {});
    await queryInterface.bulkDelete('custom_report_templates', null, {});
  },
};
