/* eslint-disable */
const { faker } = require('@faker-js/faker');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // 1. Main Navigation Menu
    const mainMenu = [
      { name: 'Dashboard', icon: 'dashboard', route: '/dashboard', parent_id: null },
      { name: 'Employees', icon: 'users', route: '/employees', parent_id: null },
      { name: 'Leave Management', icon: 'calendar', route: '/leave', parent_id: null },
      { name: 'Attendance', icon: 'clock', route: '/attendance', parent_id: null },
      { name: 'Payroll', icon: 'dollar-sign', route: '/payroll', parent_id: null },
      { name: 'Performance', icon: 'trending-up', route: '/performance', parent_id: null },
      { name: 'Recruitment', icon: 'user-plus', route: '/recruitment', parent_id: null },
      { name: 'Training', icon: 'book', route: '/training', parent_id: null },
      { name: 'Reports', icon: 'bar-chart-2', route: '/reports', parent_id: null },
      { name: 'Settings', icon: 'settings', route: '/settings', parent_id: null },
    ];

    // 2. Submenu Items
    const subMenuItems = [
      { name: 'Employee List', icon: 'list', route: '/employees/list', parent_id: 2 },
      { name: 'Add Employee', icon: 'user-plus', route: '/employees/add', parent_id: 2 },
      { name: 'Leave Requests', icon: 'file-text', route: '/leave/requests', parent_id: 3 },
      { name: 'Leave Calendar', icon: 'calendar', route: '/leave/calendar', parent_id: 3 },
      { name: 'Attendance Log', icon: 'clipboard', route: '/attendance/log', parent_id: 4 },
      { name: 'Overtime', icon: 'clock', route: '/attendance/overtime', parent_id: 4 },
      {
        name: 'Salary Structure',
        icon: 'layers',
        route: '/payroll/structure',
        parent_id: 5,
      },
      { name: 'Payslips', icon: 'file-text', route: '/payroll/payslips', parent_id: 5 },
      { name: 'Reviews', icon: 'star', route: '/performance/reviews', parent_id: 6 },
      { name: 'Goals', icon: 'target', route: '/performance/goals', parent_id: 6 },
      { name: 'Job Postings', icon: 'briefcase', route: '/recruitment/jobs', parent_id: 7 },
      { name: 'Applicants', icon: 'users', route: '/recruitment/applicants', parent_id: 7 },
      {
        name: 'Training Programs',
        icon: 'award',
        route: '/training/programs',
        parent_id: 8,
      },
      {
        name: 'Training Calendar',
        icon: 'calendar',
        route: '/training/calendar',
        parent_id: 8,
      },
      { name: 'Custom Reports', icon: 'file-text', route: '/reports/custom', parent_id: 9 },
      { name: 'Report Templates', icon: 'file', route: '/reports/templates', parent_id: 9 },
      {
        name: 'Company Settings',
        icon: 'briefcase',
        route: '/settings/company',
        parent_id: 10,
      },
      { name: 'User Management', icon: 'users', route: '/settings/users', parent_id: 10 },
    ];

    const allMenuItems = [...mainMenu, ...subMenuItems];
    await queryInterface.bulkInsert(
      'navigation_menu',
      allMenuItems.map((item) => ({
        ...item,
        created_at: new Date(),
        updated_at: new Date(),
      }))
    );

    console.log(`Seeded ${allMenuItems.length} navigation menu items`);

    // 3. Dashboard Widgets
    const dashboardWidgets = [
      {
        name: 'Employee Summary',
        component: 'EmployeeSummaryWidget',
        default_size: 'medium',
        default_position: 1,
      },
      {
        name: 'Attendance Overview',
        component: 'AttendanceOverviewWidget',
        default_size: 'large',
        default_position: 2,
      },
      {
        name: 'Leave Requests',
        component: 'LeaveRequestsWidget',
        default_size: 'medium',
        default_position: 3,
      },
      {
        name: 'Upcoming Birthdays',
        component: 'UpcomingBirthdaysWidget',
        default_size: 'small',
        default_position: 4,
      },
      {
        name: 'Recent Announcements',
        component: 'RecentAnnouncementsWidget',
        default_size: 'medium',
        default_position: 5,
      },
      {
        name: 'Quick Links',
        component: 'QuickLinksWidget',
        default_size: 'small',
        default_position: 6,
      },
      {
        name: 'Performance Snapshot',
        component: 'PerformanceSnapshotWidget',
        default_size: 'medium',
        default_position: 7,
      },
      {
        name: 'Recruitment Pipeline',
        component: 'RecruitmentPipelineWidget',
        default_size: 'large',
        default_position: 8,
      },
    ];

    await queryInterface.bulkInsert(
      'dashboard_widgets',
      dashboardWidgets.map((widget) => ({
        ...widget,
        created_at: new Date(),
        updated_at: new Date(),
      }))
    );

    console.log(`Seeded ${dashboardWidgets.length} dashboard widgets`);

    // 5. API Endpoints (for documentation and frontend development)
    const apiEndpoints = [
      { path: '/api/employees', method: 'GET', description: 'Get all employees' },
      { path: '/api/employees/{id}', method: 'GET', description: 'Get employee by ID' },
      { path: '/api/employees', method: 'POST', description: 'Create a new employee' },
      { path: '/api/employees/{id}', method: 'PUT', description: 'Update an employee' },
      { path: '/api/leave-requests', method: 'GET', description: 'Get all leave requests' },
      { path: '/api/leave-requests', method: 'POST', description: 'Create a new leave request' },
      { path: '/api/attendance', method: 'GET', description: 'Get attendance records' },
      { path: '/api/attendance', method: 'POST', description: 'Log attendance' },
      { path: '/api/payroll', method: 'GET', description: 'Get payroll information' },
      { path: '/api/reports', method: 'GET', description: 'Get available reports' },
      { path: '/api/reports/{id}', method: 'GET', description: 'Generate a specific report' },
    ];

    await queryInterface.bulkInsert(
      'api_endpoints',
      apiEndpoints.map((endpoint) => ({
        ...endpoint,
        created_at: new Date(),
        updated_at: new Date(),
      }))
    );

    console.log(`Seeded ${apiEndpoints.length} API endpoints`);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('api_endpoints', null, {});
    await queryInterface.bulkDelete('roles', null, {});
    await queryInterface.bulkDelete('dashboard_widgets', null, {});
    await queryInterface.bulkDelete('navigation_menu', null, {});
  },
};
