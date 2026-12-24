/* eslint-disable */
const { faker } = require('@faker-js/faker');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Fetch existing employees and organizations
    const employees = await queryInterface.sequelize.query(
      'SELECT employee_id, org_id FROM employees',
      { type: queryInterface.sequelize.QueryTypes.SELECT }
    );
    const organizations = await queryInterface.sequelize.query('SELECT org_id FROM organizations', {
      type: queryInterface.sequelize.QueryTypes.SELECT,
    });

    // 1. Training Programs
    const trainings = await queryInterface.bulkInsert(
      'trainings',
      Array.from({ length: 10 }, () => {
        const start_date = faker.date.future();
        const end_date = faker.date.between({
          from: start_date,
          to: new Date(start_date.getTime() + 30 * 24 * 60 * 60 * 1000), // Up to 30 days after start_date
        });

        return {
          training_name: faker.lorem.words(3),
          description: faker.lorem.sentence(),
          trainer_id: faker.helpers.arrayElement(employees).employee_id,
          start_date: start_date,
          end_date: end_date,
          location: faker.location.city(),
          max_participants: faker.number.int({ min: 10, max: 50 }),
          department_id: faker.helpers.arrayElement(employees).org_id, // Assuming department_id is the same as org_id
          status: faker.helpers.arrayElement(['scheduled', 'in_progress', 'completed']),
          created_at: new Date(),
          updated_at: new Date(),
        };
      }),
      { returning: true }
    );

    console.log(`Seeded ${trainings.length} training programs`);

    // 2. Employee Trainings
    const employeeTrainings = [];
    trainings.forEach((training) => {
      const participants = faker.helpers.arrayElements(
        employees,
        faker.number.int({ min: 5, max: training.max_participants })
      );
      participants.forEach((employee) => {
        employeeTrainings.push({
          employee_id: employee.employee_id,
          training_id: training.training_id,
          status: faker.helpers.arrayElement(['enrolled', 'completed', 'in_progress']),
          completion_date: faker.date.between({ from: training.start_date, to: training.end_date }),
          score: faker.number.float({ min: 60, max: 100, precision: 0.1 }),
          created_at: new Date(),
          updated_at: new Date(),
        });
      });
    });
    await queryInterface.bulkInsert('employee_trainings', employeeTrainings);

    console.log(`Seeded ${employeeTrainings.length} employee training records`);

    // 3. Employee Skills
    const skills = [
      'Java',
      'Python',
      'JavaScript',
      'SQL',
      'Project Management',
      'Communication',
      'Leadership',
    ];
    const employeeSkills = [];
    employees.forEach((employee) => {
      const employeeSkillCount = faker.number.int({ min: 2, max: 5 });
      faker.helpers.arrayElements(skills, employeeSkillCount).forEach((skill) => {
        employeeSkills.push({
          employee_id: employee.employee_id,
          skill_name: skill,
          proficiency_level: faker.helpers.arrayElement([
            'beginner',
            'intermediate',
            'advanced',
            'expert',
          ]),
          years_of_experience: faker.number.int({ min: 1, max: 10 }),
          created_at: new Date(),
          updated_at: new Date(),
        });
      });
    });
    await queryInterface.bulkInsert('employee_skills', employeeSkills);

    console.log(`Seeded ${employeeSkills.length} employee skills`);

    // 4. Job Postings
    const jobPostings = await queryInterface.bulkInsert(
      'job_postings',
      Array.from({ length: 5 }, () => ({
        dept_id: faker.helpers.arrayElement(employees).org_id, // Assuming dept_id is the same as org_id
        job_title: faker.person.jobTitle(),
        job_description: faker.lorem.paragraph(),
        location: faker.location.city(),
        positions_available: faker.number.int({ min: 1, max: 5 }),
        min_experience: faker.number.int({ min: 0, max: 10 }),
        salary_range_min: faker.number.int({ min: 30000, max: 50000 }),
        salary_range_max: faker.number.int({ min: 60000, max: 100000 }),
        post_date: faker.date.recent(),
        closing_date: faker.date.future(),
        status: faker.helpers.arrayElement(['open', 'closed']),
        department: faker.commerce.department(),
        created_at: new Date(),
        updated_at: new Date(),
      })),
      { returning: true }
    );

    console.log(`Seeded ${jobPostings.length} job postings`);

    // 5. Job Applications
    const jobApplications = [];
    jobPostings.forEach((posting) => {
      const applicantCount = faker.number.int({ min: 5, max: 20 });
      for (let i = 0; i < applicantCount; i++) {
        jobApplications.push({
          posting_id: posting.job_posting_id,
          dept_id: posting.dept_id,
          applicant_id: faker.helpers.arrayElement(employees).employee_id, // Using existing employees as applicants for simplicity
          status: faker.helpers.arrayElement([
            'applied',
            'reviewed',
            'interview',
            'offered',
            'rejected',
          ]),
          applied_date: faker.date.between({ from: posting.post_date, to: posting.closing_date }),
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    });
    await queryInterface.bulkInsert('job_applications', jobApplications);

    console.log(`Seeded ${jobApplications.length} job applications`);

    // 6. Employee Goals
    const employeeGoals = [];
    employees.forEach((employee) => {
      const goalCount = faker.number.int({ min: 2, max: 5 });
      for (let i = 0; i < goalCount; i++) {
        employeeGoals.push({
          employee_id: employee.employee_id,
          title: faker.lorem.sentence(),
          description: faker.lorem.paragraph(),
          start_date: faker.date.recent(),
          end_date: faker.date.future(),
          status: faker.helpers.arrayElement(['not_started', 'in_progress', 'completed']),
          weight: faker.number.float({ min: 0.1, max: 1, precision: 0.1 }),
          achieved_percentage: faker.number.float({ min: 0, max: 100, precision: 1 }),
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    });
    await queryInterface.bulkInsert('employee_goals', employeeGoals);

    console.log(`Seeded ${employeeGoals.length} employee goals`);

    // 7. Expense Claims
    const expenseClaims = [];
    const expenseClaimDetails = [];
    for (const employee of employees) {
      const claimCount = faker.number.int({ min: 0, max: 3 });
      for (let i = 0; i < claimCount; i++) {
        const claimDate = faker.date.recent();
        const claim = {
          employee_id: employee.employee_id,
          claim_date: claimDate,
          total_amount: 0, // Will be updated after adding details
          approved_amount: 0, // Will be updated after adding details
          status: faker.helpers.arrayElement(['pending', 'approved', 'rejected', 'paid']),
          created_at: new Date(),
          updated_at: new Date(),
        };
        const claimRecord = await queryInterface.bulkInsert('expense_claims', [claim], {
          returning: true,
        });
        const claimId = claimRecord[0].claim_id;

        const detailCount = faker.number.int({ min: 1, max: 5 });
        let totalAmount = 0;
        for (let j = 0; j < detailCount; j++) {
          const amount = faker.number.float({ min: 100, max: 5000, precision: 2 });
          totalAmount += amount;
          expenseClaimDetails.push({
            claim_id: claimId,
            expense_type: faker.helpers.arrayElement([
              'Travel',
              'Meals',
              'Accommodation',
              'Office Supplies',
              'Other',
            ]),
            amount: amount,
            expense_date: faker.date.between({ from: claimDate, to: new Date() }),
            description: faker.lorem.sentence(),
            created_at: new Date(),
            updated_at: new Date(),
          });
        }

        // Update total_amount and approved_amount
        await queryInterface.bulkUpdate(
          'expense_claims',
          {
            total_amount: totalAmount,
            approved_amount: claim.status === 'approved' ? totalAmount : 0,
          },
          { claim_id: claimId }
        );
      }
    }
    await queryInterface.bulkInsert('expense_claim_details', expenseClaimDetails);

    console.log(`Seeded expense claims and details`);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('expense_claim_details', null, {});
    await queryInterface.bulkDelete('expense_claims', null, {});
    await queryInterface.bulkDelete('employee_goals', null, {});
    await queryInterface.bulkDelete('job_applications', null, {});
    await queryInterface.bulkDelete('job_postings', null, {});
    await queryInterface.bulkDelete('employee_skills', null, {});
    await queryInterface.bulkDelete('employee_trainings', null, {});
    await queryInterface.bulkDelete('trainings', null, {});
  },
};
