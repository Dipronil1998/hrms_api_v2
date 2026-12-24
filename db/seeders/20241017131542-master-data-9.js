/* eslint-disable */
const { faker } = require('@faker-js/faker');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Fetch existing data
    const users = await queryInterface.sequelize.query(
      'SELECT users.user_id, employees.org_id, employees.employee_id FROM users JOIN employees ON users.user_id = employees.user_id',
      { type: queryInterface.sequelize.QueryTypes.SELECT }
    );

    const organizations = await queryInterface.sequelize.query('SELECT org_id FROM organizations', {
      type: queryInterface.sequelize.QueryTypes.SELECT,
    });

    // 1. Additional Custom Report Templates
    const additionalReportTemplates = await queryInterface.bulkInsert(
      'custom_report_templates',
      organizations.flatMap((org) => [
        {
          org_id: org.org_id,
          name: 'Employee Performance Summary',
          description: 'Quarterly performance summary for all employees',
          report_type: 'performance',
          columns: JSON.stringify([
            'employee_name',
            'department',
            'overall_score',
            'top_strength',
            'area_for_improvement',
          ]),
          filters: JSON.stringify({ date_range: 'last_quarter' }),
          sort_order: JSON.stringify({ overall_score: 'DESC' }),
          created_by: faker.helpers.arrayElement(users.filter((u) => u.org_id === org.org_id))
            .user_id,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          org_id: org.org_id,
          name: 'Training Effectiveness Report',
          description: 'Report on the effectiveness of training programs',
          report_type: 'training',
          columns: JSON.stringify([
            'training_name',
            'department',
            'participants_count',
            'average_score',
            'feedback_rating',
          ]),
          filters: JSON.stringify({ date_range: 'last_6_months' }),
          sort_order: JSON.stringify({ average_score: 'DESC' }),
          created_by: faker.helpers.arrayElement(users.filter((u) => u.org_id === org.org_id))
            .user_id,
          created_at: new Date(),
          updated_at: new Date(),
        },
      ]),
      { returning: true }
    );

    console.log(`Seeded ${additionalReportTemplates.length} additional custom report templates`);

    // 2. Additional User View Templates
    const additionalViewTemplates = await queryInterface.bulkInsert(
      'user_view_templates',
      users.flatMap((user) => [
        {
          user_id: user.user_id,
          org_id: user.org_id,
          entity_type: 'performance_review',
          template_name: 'Performance Reviews Overview',
          view_config: JSON.stringify({
            columns: ['employee_name', 'review_period', 'overall_score', 'reviewer', 'status'],
            filters: { status: 'completed' },
            sort_order: { review_period: 'DESC' },
          }),
          is_default: true,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          user_id: user.user_id,
          org_id: user.org_id,
          entity_type: 'asset',
          template_name: 'Asset Inventory View',
          view_config: JSON.stringify({
            columns: ['asset_name', 'asset_type', 'assigned_to', 'purchase_date', 'current_value'],
            filters: { status: 'active' },
            sort_order: { purchase_date: 'DESC' },
          }),
          is_default: true,
          created_at: new Date(),
          updated_at: new Date(),
        },
      ]),
      { returning: true }
    );

    console.log(`Seeded ${additionalViewTemplates.length} additional user view templates`);

    // 3. Employee Skill Matrix
    const skills = [
      'Java',
      'Python',
      'JavaScript',
      'React',
      'Node.js',
      'SQL',
      'Project Management',
      'Communication',
      'Leadership',
    ];
    const employeeSkillMatrix = [];
    users.forEach((user) => {
      if (user.org_id) {
        skills.forEach((skill) => {
          if (faker.datatype.boolean()) {
            employeeSkillMatrix.push({
              employee_id: user.employee_id,
              skill_name: skill,
              proficiency_level: faker.helpers.arrayElement([
                'Beginner',
                'Intermediate',
                'Advanced',
                'Expert',
              ]),
              last_used_date: faker.date.past(),
              created_at: new Date(),
              updated_at: new Date(),
            });
          }
        });
      }
    });
    await queryInterface.bulkInsert('employee_skill_matrix', employeeSkillMatrix);

    console.log(`Seeded ${employeeSkillMatrix.length} employee skill matrix entries`);

    // 4. Training Feedback
    const trainingFeedback = [];
    const trainings = await queryInterface.sequelize.query('SELECT training_id FROM trainings', {
      type: queryInterface.sequelize.QueryTypes.SELECT,
    });
    trainings.forEach((training) => {
      const participantCount = faker.number.int({ min: 5, max: 20 });
      for (let i = 0; i < participantCount; i++) {
        trainingFeedback.push({
          training_id: training.training_id,
          employee_id: faker.helpers.arrayElement(users).employee_id,
          rating: faker.number.int({ min: 1, max: 5 }),
          feedback: faker.lorem.paragraph(),
          submitted_date: faker.date.recent(),
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    });
    await queryInterface.bulkInsert('training_feedback', trainingFeedback);

    console.log(`Seeded ${trainingFeedback.length} training feedback entries`);

    // 5. Employee Engagement Surveys
    const surveyQuestions = [
      'How satisfied are you with your current role?',
      'Do you feel valued for your contributions to the team?',
      'How would you rate the work-life balance in our organization?',
      'Are you satisfied with the learning and development opportunities provided?',
      'How likely are you to recommend our company as a place to work?',
    ];
    const employeeEngagementSurveys = [];
    users.forEach((user) => {
      surveyQuestions.forEach((question) => {
        employeeEngagementSurveys.push({
          employee_id: user.employee_id,
          survey_date: faker.date.recent(),
          question: question,
          response: faker.number.int({ min: 1, max: 5 }),
          comments: faker.helpers.maybe(() => faker.lorem.sentence(), { probability: 0.3 }),
          created_at: new Date(),
          updated_at: new Date(),
        });
      });
    });
    await queryInterface.bulkInsert('employee_engagement_surveys', employeeEngagementSurveys);

    console.log(`Seeded ${employeeEngagementSurveys.length} employee engagement survey responses`);

    // 6. Recruitment Pipeline Stages
    const recruitmentStages = [
      'Application Review',
      'Phone Screening',
      'First Interview',
      'Technical Assessment',
      'Final Interview',
      'Offer',
    ];
    const recruitmentPipeline = [];
    const jobApplications = await queryInterface.sequelize.query(
      'SELECT application_id FROM job_applications',
      { type: queryInterface.sequelize.QueryTypes.SELECT }
    );
    jobApplications.forEach((application) => {
      const stageCount = faker.number.int({ min: 1, max: recruitmentStages.length });
      for (let i = 0; i < stageCount; i++) {
        recruitmentPipeline.push({
          application_id: application.application_id,
          stage: recruitmentStages[i],
          start_date: faker.date.recent(),
          end_date: i < stageCount - 1 ? faker.date.soon() : null,
          status: i < stageCount - 1 ? 'completed' : 'in_progress',
          notes: faker.lorem.sentence(),
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    });
    await queryInterface.bulkInsert('recruitment_pipeline', recruitmentPipeline);

    console.log(`Seeded ${recruitmentPipeline.length} recruitment pipeline entries`);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('recruitment_pipeline', null, {});
    await queryInterface.bulkDelete('employee_engagement_surveys', null, {});
    await queryInterface.bulkDelete('training_feedback', null, {});
    await queryInterface.bulkDelete('employee_skill_matrix', null, {});
    await queryInterface.bulkDelete('user_view_templates', null, {});
    await queryInterface.bulkDelete('custom_report_templates', null, {});
  },
};
