/* eslint-disable */
const { faker } = require('@faker-js/faker');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Fetch existing data
    const employees = await queryInterface.sequelize.query(
      'SELECT employee_id, user_id, org_id, join_date FROM employees',
      { type: queryInterface.sequelize.QueryTypes.SELECT }
    );
    const organizations = await queryInterface.sequelize.query('SELECT org_id FROM organizations', {
      type: queryInterface.sequelize.QueryTypes.SELECT,
    });

    // 1. Onboarding Checklists
    const onboardingTasks = [
      'Complete new hire paperwork',
      'Set up workstation',
      'Introduction to team',
      'Review company policies',
      'Set up email and accounts',
      'Assign mentor',
      'Schedule orientation',
      'Review job responsibilities',
      'Complete required trainings',
    ];
    const onboardingChecklists = [];
    employees.forEach((employee) => {
      onboardingTasks.forEach((task) => {
        onboardingChecklists.push({
          employee_id: employee.employee_id,
          task: task,
          status: faker.helpers.arrayElement(['Pending', 'In Progress', 'Completed']),
          due_date: faker.date.past(),
          completed_date: faker.helpers.maybe(() => faker.date.past(), { probability: 0.7 }),
          created_at: new Date(),
          updated_at: new Date(),
        });
      });
    });
    await queryInterface.bulkInsert('onboarding_checklists', onboardingChecklists);
    console.log(`Seeded ${onboardingChecklists.length} onboarding checklist items`);

    // 2. Exit Interviews
    const exitInterviews = [];
    employees.slice(0, 20).forEach((employee) => {
      exitInterviews.push({
        employee_id: employee.employee_id,
        exit_date: faker.date.past(),
        reason_for_leaving: faker.helpers.arrayElement([
          'New job',
          'Relocation',
          'Personal reasons',
          'Retirement',
        ]),
        interviewer_id: faker.helpers.arrayElement(employees).employee_id,
        feedback: faker.lorem.paragraph(),
        recommendations: faker.lorem.sentences(2),
        created_at: new Date(),
        updated_at: new Date(),
      });
    });
    await queryInterface.bulkInsert('exit_interviews', exitInterviews);
    console.log(`Seeded ${exitInterviews.length} exit interviews`);

    // 3. Company Policies
    const policyTypes = [
      'Code of Conduct',
      'IT Usage Policy',
      'Travel Policy',
      'Work from Home Policy',
      'Anti-Discrimination Policy',
    ];
    const companyPolicies = [];
    organizations.forEach((org) => {
      policyTypes.forEach((policy) => {
        companyPolicies.push({
          org_id: org.org_id,
          policy_name: policy,
          description: faker.lorem.paragraph(),
          effective_date: faker.date.past(),
          last_updated: faker.date.recent(),
          created_at: new Date(),
          updated_at: new Date(),
        });
      });
    });
    await queryInterface.bulkInsert('company_policies', companyPolicies);
    console.log(`Seeded ${companyPolicies.length} company policies`);

    // 4. Benefits Plans
    const benefitTypes = [
      'Health Insurance',
      'Dental Insurance',
      'Vision Insurance',
      '401(k)',
      'Life Insurance',
    ];
    let benefitsPlans = [];
    organizations.forEach((org) => {
      benefitTypes.forEach((benefit) => {
        benefitsPlans.push({
          org_id: org.org_id,
          plan_name: `${benefit} Plan`,
          description: faker.lorem.sentence(),
          provider: faker.company.name(),
          start_date: faker.date.past(),
          end_date: faker.date.future(),
          created_at: new Date(),
          updated_at: new Date(),
        });
      });
    });
    await queryInterface.bulkInsert('benefits_plans', benefitsPlans, {
      returning: true,
    });
    console.log(`Seeded ${benefitsPlans.length} benefits plans`);

    // 5. Employee Benefits Enrollment
    const employeeBenefits = [];
    for await (const employee of employees) {
      benefitsPlans = await queryInterface.sequelize.query('SELECT * FROM benefits_plans', {
        type: queryInterface.sequelize.QueryTypes.SELECT,
      });

      const orgBenefits = benefitsPlans.filter((plan) => plan.org_id === employee.org_id);
      orgBenefits.forEach((benefit) => {
        if (faker.datatype.boolean()) {
          employeeBenefits.push({
            employee_id: employee.employee_id,
            plan_id: benefit.plan_id,
            enrollment_date: faker.date.between({ from: employee.join_date, to: new Date() }),
            status: 'Active',
            created_at: new Date(),
            updated_at: new Date(),
          });
        }
      });
    }
    await queryInterface.bulkInsert('employee_benefits_enrollment', employeeBenefits);
    console.log(`Seeded ${employeeBenefits.length} employee benefits enrollments`);

    // 6. Projects
    let projects = [];
    organizations.forEach((org) => {
      for (let i = 0; i < 5; i++) {
        projects.push({
          org_id: org.org_id,
          project_name: faker.commerce.productName(),
          description: faker.lorem.sentence(),
          start_date: faker.date.past(),
          end_date: faker.date.future(),
          status: faker.helpers.arrayElement(['Planning', 'In Progress', 'Completed', 'On Hold']),
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    });
    await queryInterface.bulkInsert('projects', projects);
    console.log(`Seeded ${projects.length} projects`);

    // 7. Employee Project Assignments

    projects = await queryInterface.sequelize.query('SELECT * FROM projects', {
      type: queryInterface.sequelize.QueryTypes.SELECT,
    });

    const projectAssignments = [];
    projects.forEach((project) => {
      const orgEmployees = employees.filter((emp) => emp.org_id === project.org_id);
      const assigneeCount = faker.number.int({ min: 2, max: 5 });
      faker.helpers.arrayElements(orgEmployees, assigneeCount).forEach((employee) => {
        projectAssignments.push({
          project_id: project.project_id,
          employee_id: employee.employee_id,
          role: faker.helpers.arrayElement(['Project Manager', 'Developer', 'Designer', 'Tester']),
          start_date: project.start_date,
          end_date: project.end_date,
          created_at: new Date(),
          updated_at: new Date(),
        });
      });
    });
    await queryInterface.bulkInsert('employee_project_assignments', projectAssignments);
    console.log(`Seeded ${projectAssignments.length} employee project assignments`);

    // 8. Employee Grievances
    const grievances = [];
    employees.forEach((employee) => {
      if (faker.datatype.boolean()) {
        grievances.push({
          employee_id: employee.employee_id,
          grievance_type: faker.helpers.arrayElement([
            'Work Environment',
            'Compensation',
            'Management',
            'Discrimination',
            'Harassment',
          ]),
          description: faker.lorem.paragraph(),
          submission_date: faker.date.recent(),
          status: faker.helpers.arrayElement(['Submitted', 'Under Review', 'Resolved', 'Closed']),
          resolution: faker.helpers.maybe(() => faker.lorem.paragraph()),
          resolved_date: faker.helpers.maybe(() => faker.date.recent()),
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    });
    await queryInterface.bulkInsert('grievances', grievances);
    console.log(`Seeded ${grievances.length} employee grievances`);

    // 9. Organizational Chart
    const orgChart = [];
    employees.forEach((employee) => {
      if (employee && employee.employee_id) {
        orgChart.push({
          employee_id: employee?.employee_id || null,
          manager_id: faker.helpers.arrayElement([...employees, null])?.employee_id || null,
          department_id: faker.helpers.arrayElement([1, 2, 3, 4, 5]), // Assuming 5 departments
          position_id: faker.helpers.arrayElement([1, 2, 3, 4, 5]),
          level: faker.number.int({ min: 1, max: 5 }),
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    });

    await queryInterface.bulkInsert('organizational_chart', orgChart);
    console.log(`Seeded ${orgChart.length} organizational chart entries`);

    // 10. Employee Certifications
    const certifications = [
      'PMP',
      'CISSP',
      'AWS Certified Solutions Architect',
      'ITIL Foundation',
      'Scrum Master',
    ];
    const employeeCertifications = [];
    employees.forEach((employee) => {
      if (faker.datatype.boolean()) {
        employeeCertifications.push({
          employee_id: employee.employee_id,
          certification_name: faker.helpers.arrayElement(certifications),
          issuing_organization: faker.company.name(),
          issue_date: faker.date.past(),
          expiry_date: faker.date.future(),
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    });
    await queryInterface.bulkInsert('employee_certifications', employeeCertifications);
    console.log(`Seeded ${employeeCertifications.length} employee certifications`);

    // 11. Time-off Accrual Rules
    const accrualRules = [];
    organizations.forEach((org) => {
      accrualRules.push({
        org_id: org.org_id,
        leave_type: 'Vacation',
        accrual_rate: 1.67, // 20 days per year
        max_accrual: 240, // 30 days
        created_at: new Date(),
        updated_at: new Date(),
      });
    });
    await queryInterface.bulkInsert('time_off_accrual_rules', accrualRules);
    console.log(`Seeded ${accrualRules.length} time-off accrual rules`);

    // 12. Salary Revision History
    const salaryRevisions = [];
    employees.forEach((employee) => {
      let currentSalary = faker.number.int({ min: 30000, max: 150000 });
      for (let i = 0; i < 3; i++) {
        const newSalary = currentSalary * (1 + faker.number.float({ min: 0.02, max: 0.1 }));
        salaryRevisions.push({
          employee_id: employee.employee_id,
          previous_salary: currentSalary,
          new_salary: newSalary,
          effective_date: faker.date.past(),
          reason: faker.helpers.arrayElement([
            'Annual Increment',
            'Promotion',
            'Market Adjustment',
          ]),
          approved_by: faker.helpers.arrayElement(employees).employee_id,
          created_at: new Date(),
          updated_at: new Date(),
        });
        currentSalary = newSalary;
      }
    });
    await queryInterface.bulkInsert('salary_revision_history', salaryRevisions);
    console.log(`Seeded ${salaryRevisions.length} salary revisions`);

    // 13. Job Descriptions
    const jobDescriptions = [];
    organizations.forEach((org) => {
      for (let i = 0; i < 10; i++) {
        jobDescriptions.push({
          org_id: org.org_id,
          job_title: faker.person.jobTitle(),
          department: faker.commerce.department(),
          responsibilities: faker.lorem.paragraphs(2),
          qualifications: faker.lorem.paragraphs(1),
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    });
    await queryInterface.bulkInsert('job_descriptions', jobDescriptions);
    console.log(`Seeded ${jobDescriptions.length} job descriptions`);

    // 14. Employee Referrals
    const employeeReferrals = [];
    employees.forEach((employee) => {
      if (faker.datatype.boolean()) {
        employeeReferrals.push({
          referrer_id: employee.employee_id,
          referred_name: faker.person.fullName(),
          referred_email: faker.internet.email(),
          referred_phone: faker.phone.number(),
          job_opening_id: faker.helpers.arrayElement([1, 2, 3, 4, 5]), // Assuming 5 job openings
          status: faker.helpers.arrayElement([
            'Submitted',
            'Under Review',
            'Interviewed',
            'Hired',
            'Rejected',
          ]),
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    });
    await queryInterface.bulkInsert('employee_referrals', employeeReferrals);
    console.log(`Seeded ${employeeReferrals.length} employee referrals`);

    // 15. Employee Recognition
    const employeeRecognitions = [];
    employees.forEach((employee) => {
      if (faker.datatype.boolean()) {
        employeeRecognitions.push({
          employee_id: employee.employee_id,
          recognition_type: faker.helpers.arrayElement([
            'Employee of the Month',
            'Outstanding Performance',
            'Innovation Award',
            'Team Player Award',
          ]),
          description: faker.lorem.sentence(),
          date_awarded: faker.date.recent(),
          awarded_by: faker.helpers.arrayElement(employees).employee_id,
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    });
    await queryInterface.bulkInsert('employee_recognitions', employeeRecognitions);
    console.log(`Seeded ${employeeRecognitions.length} employee recognitions`);

    // 16. Health and Safety Incidents
    const healthAndSafetyIncidents = [];
    organizations.forEach((org) => {
      for (let i = 0; i < faker.number.int({ min: 1, max: 5 }); i++) {
        healthAndSafetyIncidents.push({
          org_id: org.org_id,
          incident_type: faker.helpers.arrayElement([
            'Injury',
            'Near Miss',
            'Property Damage',
            'Health Hazard',
          ]),
          description: faker.lorem.paragraph(),
          date_occurred: faker.date.recent(),
          reported_by: faker.helpers.arrayElement(employees.filter((e) => e.org_id === org.org_id))
            .employee_id,
          status: faker.helpers.arrayElement(['Reported', 'Under Investigation', 'Resolved']),
          resolution: faker.helpers.maybe(() => faker.lorem.sentence()),
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    });
    await queryInterface.bulkInsert('health_and_safety_incidents', healthAndSafetyIncidents);
    console.log(`Seeded ${healthAndSafetyIncidents.length} health and safety incidents`);

    const externalContractors = [];
    organizations.forEach((org) => {
      for (let i = 0; i < faker.number.int({ min: 2, max: 5 }); i++) {
        externalContractors.push({
          org_id: org.org_id,
          contractor_name: faker.company.name(),
          contact_person: faker.person.fullName(),
          email: faker.internet.email(),
          phone: faker.phone.number(),
          service_provided: faker.helpers.arrayElement([
            'IT Support',
            'Cleaning',
            'Security',
            'Consulting',
            'Maintenance',
          ]),
          contract_start_date: faker.date.past(),
          contract_end_date: faker.date.future(),
          status: faker.helpers.arrayElement(['Active', 'Inactive', 'Pending Renewal']),
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    });
    await queryInterface.bulkInsert('external_contractors', externalContractors);
    console.log(`Seeded ${externalContractors.length} external contractors`);

    // 18. Audit Trails
    const sampleData = [];
    const actions = ['INSERT', 'UPDATE', 'DELETE'];
    const tableName = ['users', 'employees', 'departments', 'roles'];
    const entityTypes = ['User', 'Employee', 'Department', 'Role'];

    for (let i = 0; i < 100; i++) {
      sampleData.push({
        user_id: faker.helpers.arrayElement(employees).employee_id,
        table_name: tableName[Math.floor(Math.random() * tableName.length)],
        entity_type: entityTypes[Math.floor(Math.random() * entityTypes.length)],
        action: actions[Math.floor(Math.random() * actions.length)],
        changes: JSON.stringify({ field: 'sample_field', old_value: 'old', new_value: 'new' }),
        record_id: Math.floor(Math.random() * 1000) + 1,
        old_data: JSON.stringify({ sample: 'old data' }),
        new_data: JSON.stringify({ sample: 'new data' }),
        ip_address: faker.internet.ip(),
        user_agent: faker.internet.userAgent(),
        timestamp: faker.date.recent(),
      });
    }
    await queryInterface.bulkInsert('audit_logs', sampleData);
    console.log(`Seeded ${sampleData.length} audit trail entries`);

    // 19. Notifications and Alerts
    const notifications = [];
    const notificationTypes = [
      'Leave Approval',
      'Performance Review Due',
      'Payslip Generated',
      'New Job Application',
      'Training Reminder',
    ];
    employees.forEach((employee) => {
      for (let i = 0; i < faker.number.int({ min: 1, max: 5 }); i++) {
        notifications.push({
          employee_id: employee.employee_id,
          notification_type: faker.helpers.arrayElement(notificationTypes),
          message: faker.lorem.sentence(),
          is_read: faker.datatype.boolean(),
          created_at: faker.date.recent(),
          updated_at: new Date(),
        });
      }
    });
    await queryInterface.bulkInsert('employee_notifications', notifications);
    console.log(`Seeded ${notifications.length} employee_notifications`);

    // 20. Report Scheduler
    const reportSchedules = [];
    const reportTypes = [
      'Employee Attendance',
      'Payroll Summary',
      'Leave Balance',
      'Performance Overview',
      'Recruitment Pipeline',
    ];
    organizations.forEach((org) => {
      reportTypes.forEach((reportType) => {
        reportSchedules.push({
          org_id: org.org_id,
          report_name: reportType,
          schedule_type: faker.helpers.arrayElement(['Daily', 'Weekly', 'Monthly', 'Quarterly']),
          next_run_date: faker.date.soon(),
          recipients: JSON.stringify([faker.internet.email(), faker.internet.email()]),
          is_active: faker.datatype.boolean(),
          created_at: new Date(),
          updated_at: new Date(),
        });
      });
    });
    await queryInterface.bulkInsert('report_schedules', reportSchedules);
    console.log(`Seeded ${reportSchedules.length} report schedules`);

    // 21. Employee Self-Service Configurations
    const selfServiceConfigs = [];
    const configOptions = [
      'Update Personal Info',
      'View Payslips',
      'Apply for Leave',
      'View Performance Reviews',
      'Update Bank Details',
    ];
    organizations.forEach((org) => {
      configOptions.forEach((option) => {
        selfServiceConfigs.push({
          org_id: org.org_id,
          config_name: option,
          is_enabled: faker.datatype.boolean(),
          requires_approval: faker.datatype.boolean(),
          approver_role: faker.helpers.arrayElement(['HR Manager', 'Department Head', 'Team Lead']),
          created_at: new Date(),
          updated_at: new Date(),
        });
      });
    });
    await queryInterface.bulkInsert('employee_self_service_configs', selfServiceConfigs);
    console.log(`Seeded ${selfServiceConfigs.length} employee self-service configurations`);

    // 22. Company Announcements
    const announcements = [];
    organizations.forEach((org) => {
      for (let i = 0; i < faker.number.int({ min: 3, max: 10 }); i++) {
        announcements.push({
          org_id: org.org_id,
          title: faker.lorem.sentence(),
          content: faker.lorem.paragraphs(2),
          created_by: faker.helpers.arrayElement(employees.filter((e) => e.org_id === org.org_id))
            .employee_id,
          publish_date: faker.date.recent(),
          expiry_date: faker.date.future(),
          is_active: faker.datatype.boolean(),
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    });
    await queryInterface.bulkInsert('announcements', announcements);
    console.log(`Seeded ${announcements.length} company announcements`);

    // 23. Employee Handbook Sections
    const handbookSections = [
      'Company Overview',
      'Code of Conduct',
      'Employment Policies',
      'Compensation and Benefits',
      'Time Off and Leave Policies',
      'Work Schedule',
      'Performance Management',
      'Professional Development',
      'Health and Safety',
      'IT Policies',
      'Travel Policies',
      'Disciplinary Procedures',
    ];
    const employeeHandbook = [];
    organizations.forEach((org) => {
      handbookSections.forEach((section, index) => {
        employeeHandbook.push({
          org_id: org.org_id,
          section_name: section,
          content: faker.lorem.paragraphs(3),
          last_updated: faker.date.recent(),
          updated_by: faker.helpers.arrayElement(employees.filter((e) => e.org_id === org.org_id))
            .employee_id,
          section_order: index + 1,
          is_active: true,
          created_at: new Date(),
          updated_at: new Date(),
        });
      });
    });
    await queryInterface.bulkInsert('employee_handbook', employeeHandbook);
    console.log(`Seeded ${employeeHandbook.length} employee handbook sections`);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('onboarding_checklists', null, {});
    await queryInterface.bulkDelete('exit_interviews', null, {});
    await queryInterface.bulkDelete('company_policies', null, {});
    await queryInterface.bulkDelete('benefits_plans', null, {});
    await queryInterface.bulkDelete('employee_benefits_enrollment', null, {});
    await queryInterface.bulkDelete('projects', null, {});
    await queryInterface.bulkDelete('employee_project_assignments', null, {});
    await queryInterface.bulkDelete('employee_grievances', null, {});
    await queryInterface.bulkDelete('organizational_chart', null, {});
    await queryInterface.bulkDelete('employee_certifications', null, {});
    await queryInterface.bulkDelete('time_off_accrual_rules', null, {});
    await queryInterface.bulkDelete('salary_revision_history', null, {});
    await queryInterface.bulkDelete('job_descriptions', null, {});
    await queryInterface.bulkDelete('employee_referrals', null, {});
    await queryInterface.bulkDelete('employee_recognitions', null, {});
    await queryInterface.bulkDelete('health_and_safety_incidents', null, {});
    await queryInterface.bulkDelete('external_contractors', null, {});
    await queryInterface.bulkDelete('audit_trails', null, {});
    await queryInterface.bulkDelete('notifications', null, {});
    await queryInterface.bulkDelete('report_schedules', null, {});
    await queryInterface.bulkDelete('employee_self_service_configs', null, {});
    await queryInterface.bulkDelete('company_announcements', null, {});
    await queryInterface.bulkDelete('employee_handbook', null, {});
  },
};
