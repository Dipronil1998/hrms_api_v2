/* eslint-disable */
const { faker } = require('@faker-js/faker');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Fetch existing employees and organizations
    const employees = await queryInterface.sequelize.query(
      'SELECT employee_id, org_id, join_date, status FROM employees',
      { type: queryInterface.sequelize.QueryTypes.SELECT }
    );
    const organizations = await queryInterface.sequelize.query('SELECT org_id FROM organizations', {
      type: queryInterface.sequelize.QueryTypes.SELECT,
    });

    // 1. Timesheets
    const timesheets = [];
    employees.forEach((employee) => {
      for (let i = 0; i < 30; i++) {
        const date = faker.date.recent({ days: 60 });
        timesheets.push({
          employee_id: employee.employee_id,
          date: date,
          start_time: new Date(date.setHours(9, 0, 0)),
          end_time: new Date(date.setHours(17, 0, 0)),
          hours_worked: 8,
          description: faker.lorem.sentence(),
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    });
    await queryInterface.bulkInsert('timesheets', timesheets);

    console.log(`Seeded ${timesheets.length} timesheet entries`);

    // 2. Travel Requests
    const travelRequests = [];
    employees.forEach((employee) => {
      const requestCount = faker.number.int({ min: 0, max: 3 });
      for (let i = 0; i < requestCount; i++) {
        travelRequests.push({
          employee_id: employee.employee_id,
          purpose: faker.lorem.sentence(),
          start_date: faker.date.future(),
          end_date: faker.date.future(),
          destination: faker.location.city(),
          estimated_cost: faker.number.float({ min: 1000, max: 10000, precision: 2 }),
          status: faker.helpers.arrayElement(['pending', 'approved', 'rejected', 'completed']),
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    });
    await queryInterface.bulkInsert('travel_reimbursement', travelRequests);

    console.log(`Seeded ${travelRequests.length} travel requests`);

    // 3. Employee Documents
    const documentTypes = await queryInterface.sequelize.query(
      'SELECT type_id, type_name FROM document_types',
      { type: queryInterface.sequelize.QueryTypes.SELECT }
    );

    const employeeDocuments = [];
    employees.forEach((employee) => {
      documentTypes.forEach((docType) => {
        if (faker.datatype.boolean()) {
          employeeDocuments.push({
            employee_id: employee.employee_id,
            document_type_id: docType.type_id,
            document_name: `${employee.employee_id}_${docType.type_name.replace(/\s/g, '_')}.pdf`,
            document_url: faker.internet.url(),
            uploaded_at: faker.date.past(),
            expiry_date: faker.date.future(),
            created_at: new Date(),
            updated_at: new Date(),
          });
        }
      });
    });
    await queryInterface.bulkInsert('employee_documents', employeeDocuments);

    console.log(`Seeded ${employeeDocuments.length} employee documents`);

    // 4. Onboarding Checklists
    const onboardingTasks = [
      'Complete new hire paperwork',
      'Set up workstation',
      'Introduce to team members',
      'Review company policies',
      'Set up email and system accounts',
      'Schedule orientation session',
      'Assign mentor',
      'Review job responsibilities',
      'Complete required trainings',
    ];

    const onboardingChecklists = [];
    employees.forEach((employee) => {
      // if (faker.date.recent(90) > employee.join_date) {
      onboardingTasks.forEach((task) => {
        onboardingChecklists.push({
          employee_id: employee.employee_id,
          task: task,
          due_date: faker.date.soon({ days: 30, refDate: employee.join_date }),
          status: faker.helpers.arrayElement(['Pending', 'In Progress', 'Completed']),
          comments: faker.lorem.sentence(),
          created_at: new Date(),
          updated_at: new Date(),
        });
      });
      // }
    });
    await queryInterface.bulkInsert('onboarding_checklists', onboardingChecklists);

    console.log(`Seeded ${onboardingChecklists.length} onboarding checklist items`);

    // 5. Exit Interviews
    const exitInterviews = [];
    employees
      .filter((e) => e.status === 'terminated')
      .forEach((employee) => {
        exitInterviews.push({
          employee_id: employee.employee_id,
          exit_date: faker.date.past(),
          interviewer_id: faker.helpers.arrayElement(
            employees.filter((e) => e.employee_id !== employee.employee_id)
          ).employee_id,
          reason_for_leaving: faker.lorem.sentence(),
          feedback: faker.lorem.paragraph(),
          recommendations: faker.lorem.sentences(2),
          created_at: new Date(),
          updated_at: new Date(),
        });
      });
    await queryInterface.bulkInsert('exit_interviews', exitInterviews);

    console.log(`Seeded ${exitInterviews.length} exit interviews`);

    // 6. Employee Benefits
    // const benefitTypes = [
    //   'Health Insurance',
    //   'Life Insurance',
    //   'Retirement Plan',
    //   'Paid Time Off',
    //   'Professional Development',
    // ];
    // const employeeBenefits = [];
    // employees.forEach((employee) => {
    //   benefitTypes.forEach((benefitType) => {
    //     if (faker.datatype.boolean()) {
    //       employeeBenefits.push({
    //         employee_id: employee.employee_id,
    //         benefit_type: benefitType,
    //         start_date: employee.join_date,
    //         end_date: null,
    //         status: 'active',
    //         created_at: new Date(),
    //         updated_at: new Date(),
    //       });
    //     }
    //   });
    // });
    // await queryInterface.bulkInsert('employee_benefits', employeeBenefits);
    //
    // console.log(`Seeded ${employeeBenefits.length} employee benefits`);

    // 7. Salary Revision History
    const salaryRevisions = [];
    employees.forEach((employee) => {
      let currentSalary = faker.number.int({ min: 300000, max: 1500000 });
      const revisionDate = new Date(employee.join_date);
      while (revisionDate < new Date()) {
        const newSalary = currentSalary * (1 + faker.number.float({ min: 0.05, max: 0.15 }));
        salaryRevisions.push({
          employee_id: employee.employee_id,
          previous_salary: currentSalary,
          new_salary: newSalary,
          effective_date: revisionDate,
          reason: faker.helpers.arrayElement([
            'Annual increment',
            'Promotion',
            'Performance based hike',
          ]),
          approved_by: faker.helpers.arrayElement(
            employees.filter((e) => e.employee_id !== employee.employee_id)
          ).employee_id,
          created_at: new Date(),
          updated_at: new Date(),
        });
        currentSalary = newSalary;
        revisionDate.setFullYear(revisionDate.getFullYear() + 1);
      }
    });
    await queryInterface.bulkInsert('salary_revision_history', salaryRevisions);

    console.log(`Seeded ${salaryRevisions.length} salary revisions`);

    // 8. Performance Metrics
    const performanceMetrics = [];
    employees.forEach((employee) => {
      const reviewDate = faker.date.recent();
      performanceMetrics.push({
        employee_id: employee.employee_id,
        review_date: reviewDate,
        productivity_score: faker.number.float({ min: 1, max: 5, precision: 0.1 }),
        quality_score: faker.number.float({ min: 1, max: 5, precision: 0.1 }),
        attendance_score: faker.number.float({ min: 1, max: 5, precision: 0.1 }),
        teamwork_score: faker.number.float({ min: 1, max: 5, precision: 0.1 }),
        comments: faker.lorem.paragraph(),
        created_at: new Date(),
        updated_at: new Date(),
      });
    });
    await queryInterface.bulkInsert('performance_metrics', performanceMetrics);

    console.log(`Seeded ${performanceMetrics.length} performance metrics`);

    // 9. Company Policies
    const companyPolicies = [];
    organizations.forEach((org) => {
      [
        'Code of Conduct',
        'Leave Policy',
        'Work from Home Policy',
        'IT Usage Policy',
        'Anti-Harassment Policy',
      ].forEach((policyName) => {
        companyPolicies.push({
          org_id: org.org_id,
          policy_name: policyName,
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

    // 10. Grievances
    const grievances = [];
    employees.forEach((employee) => {
      if (faker.datatype.boolean()) {
        grievances.push({
          employee_id: employee.employee_id,
          grievance_type: faker.helpers.arrayElement([
            'Work Environment',
            'Compensation',
            'Management',
            'Coworker Conflict',
          ]),
          description: faker.lorem.paragraph(),
          submission_date: faker.date.recent(),
          status: faker.helpers.arrayElement(['Submitted', 'Under Review', 'Resolved', 'Closed']),
          resolution: faker.lorem.paragraph(),
          resolved_date: faker.date.soon(),
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    });
    await queryInterface.bulkInsert('grievances', grievances);

    console.log(`Seeded ${grievances.length} grievances`);

    // 11. Announcements
    const announcements = [];
    organizations.forEach((org) => {
      for (let i = 0; i < 5; i++) {
        announcements.push({
          org_id: org.org_id,
          title: faker.lorem.sentence(),
          content: faker.lorem.paragraphs(2),
          publish_date: faker.date.recent(),
          expiry_date: faker.date.future(),
          created_by: faker.helpers.arrayElement(employees.filter((e) => e.org_id === org.org_id))
            .employee_id,
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    });
    await queryInterface.bulkInsert('announcements', announcements);

    console.log(`Seeded ${announcements.length} announcements`);

    // 12. Company Calendar Events
    const calendarEvents = [];
    organizations.forEach((org) => {
      for (let i = 0; i < 10; i++) {
        const startDate = faker.date.future();
        calendarEvents.push({
          org_id: org.org_id,
          event_name: faker.helpers.arrayElement([
            'Team Building',
            'Training Session',
            'Company Picnic',
            'Board Meeting',
            'Product Launch',
          ]),
          description: faker.lorem.sentence(),
          start_date: startDate,
          end_date: faker.date.soon({ refDate: startDate }),
          location: faker.location.city(),
          created_by: faker.helpers.arrayElement(employees.filter((e) => e.org_id === org.org_id))
            .employee_id,
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    });
    await queryInterface.bulkInsert('company_calendar_events', calendarEvents);

    console.log(`Seeded ${calendarEvents.length} company calendar events`);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('company_calendar_events', null, {});
    await queryInterface.bulkDelete('announcements', null, {});
    await queryInterface.bulkDelete('grievances', null, {});
    await queryInterface.bulkDelete('company_policies', null, {});
    await queryInterface.bulkDelete('performance_metrics', null, {});
    await queryInterface.bulkDelete('salary_revision_history', null, {});
    await queryInterface.bulkDelete('employee_benefits', null, {});
    await queryInterface.bulkDelete('exit_interviews', null, {});
    await queryInterface.bulkDelete('onboarding_checklists', null, {});
    await queryInterface.bulkDelete('employee_documents', null, {});
    await queryInterface.bulkDelete('travel_reimbursement', null, {});
    await queryInterface.bulkDelete('timesheets', null, {});
  },
};
