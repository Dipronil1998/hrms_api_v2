/* eslint-disable */
const { faker } = require('@faker-js/faker');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Fetch existing employees
    const employees = await queryInterface.sequelize.query(
      'SELECT employee_id, org_id, join_date FROM employees',
      { type: queryInterface.sequelize.QueryTypes.SELECT }
    );

    // 1. Attendance Records
    const attendanceRecords = [];
    const currentDate = new Date();
    for (const employee of employees) {
      const date = new Date(employee.join_date);
      while (date <= currentDate) {
        if (date.getDay() !== 0 && date.getDay() !== 6) {
          // Exclude weekends
          attendanceRecords.push({
            employee_id: employee.employee_id,
            date: date,
            check_in: new Date(date.setHours(9, faker.number.int({ min: 0, max: 59 }), 0)),
            check_out: new Date(date.setHours(18, faker.number.int({ min: 0, max: 59 }), 0)),
            status: faker.helpers.arrayElement([
              'present',
              'present',
              'present',
              'present',
              'half_day',
              'absent',
            ]),
            created_at: new Date(),
            updated_at: new Date(),
          });
        }
        date.setDate(date.getDate() + 1);
      }
    }
    await queryInterface.bulkInsert('attendance', attendanceRecords);

    console.log(`Seeded ${attendanceRecords.length} attendance records`);

    // 2. Leave Types
    const leaveTypes = await queryInterface.bulkInsert(
      'leave_types',
      [
        {
          leave_type_name: 'Annual Leave',
          description: 'Yearly allocated leave',
          is_paid: true,
          org_id: employees[0].org_id,
        },
        {
          leave_type_name: 'Sick Leave',
          description: 'Leave for health issues',
          is_paid: true,
          org_id: employees[0].org_id,
        },
        {
          leave_type_name: 'Unpaid Leave',
          description: 'Leave without pay',
          is_paid: false,
          org_id: employees[0].org_id,
        },
      ],
      { returning: true }
    );

    console.log(`Seeded ${leaveTypes.length} leave types`);

    // 3. Leave Requests
    const leaveRequests = [];
    for (const employee of employees) {
      const numRequests = faker.number.int({ min: 1, max: 5 });
      for (let i = 0; i < numRequests; i++) {
        const startDate = faker.date.between({ from: employee.join_date, to: currentDate });
        const endDate = new Date(startDate);
        endDate.setDate(endDate.getDate() + faker.number.int({ min: 1, max: 5 }));
        leaveRequests.push({
          employee_id: employee.employee_id,
          leave_type_id: faker.helpers.arrayElement(leaveTypes).leave_type_id,
          start_date: startDate,
          end_date: endDate,
          reason: faker.lorem.sentence(),
          status: faker.helpers.arrayElement(['pending', 'approved', 'rejected']),
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    }
    await queryInterface.bulkInsert('leave_requests', leaveRequests);

    console.log(`Seeded ${leaveRequests.length} leave requests`);

    // 4. Salary Components
    const salaryComponents = await queryInterface.bulkInsert(
      'salary_components',
      [
        {
          org_id: employees[0].org_id,
          component_name: 'Basic Salary',
          component_type: 'earning',
          is_taxable: true,
        },
        {
          org_id: employees[0].org_id,
          component_name: 'HRA',
          component_type: 'earning',
          is_taxable: false,
        },
        {
          org_id: employees[0].org_id,
          component_name: 'PF',
          component_type: 'deduction',
          is_taxable: false,
        },
        {
          org_id: employees[0].org_id,
          component_name: 'Professional Tax',
          component_type: 'deduction',
          is_taxable: false,
        },
      ],
      { returning: true }
    );

    console.log(`Seeded ${salaryComponents.length} salary components`);

    // 5. Employee Salary Structure
    const salaryStructures = [];
    for (const employee of employees) {
      const basicSalary = faker.number.int({ min: 20000, max: 100000 });
      salaryStructures.push(
        {
          employee_id: employee.employee_id,
          component_id: salaryComponents.find((c) => c.component_name === 'Basic Salary')
            .component_id,
          amount: basicSalary,
          effective_from: employee.join_date,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          employee_id: employee.employee_id,
          component_id: salaryComponents.find((c) => c.component_name === 'HRA').component_id,
          amount: basicSalary * 0.4,
          effective_from: employee.join_date,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          employee_id: employee.employee_id,
          component_id: salaryComponents.find((c) => c.component_name === 'PF').component_id,
          amount: Math.min(basicSalary * 0.12, 1800),
          effective_from: employee.join_date,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          employee_id: employee.employee_id,
          component_id: salaryComponents.find((c) => c.component_name === 'Professional Tax')
            .component_id,
          amount: 200,
          effective_from: employee.join_date,
          created_at: new Date(),
          updated_at: new Date(),
        }
      );
    }
    await queryInterface.bulkInsert('employee_salary_structure', salaryStructures);

    console.log(`Seeded ${salaryStructures.length} salary structure entries`);

    // 6. Payroll
    const payrollRecords = [];
    const payslips = [];
    const payslipDetails = [];
    let currentMonth = new Date(employees[0].join_date).getMonth();
    let currentYear = new Date(employees[0].join_date).getFullYear();
    while (new Date(currentYear, currentMonth) <= currentDate) {
      const payroll = await queryInterface.bulkInsert(
        'payroll',
        [
          {
            org_id: employees[0].org_id,
            month: currentMonth + 1,
            year: currentYear,
            start_date: new Date(currentYear, currentMonth, 1),
            end_date: new Date(currentYear, currentMonth + 1, 0),
            status: 'processed',
            created_at: new Date(),
            updated_at: new Date(),
          },
        ],
        { returning: true }
      );
      payrollRecords.push(payroll[0]);

      for (const employee of employees) {
        const employeeSalaryStructure = salaryStructures.filter(
          (s) => s.employee_id === employee.employee_id
        );
        const grossSalary = employeeSalaryStructure.reduce(
          (sum, structure) =>
            structure.component_id ===
              salaryComponents.find((c) => c.component_name === 'PF').component_id ||
            structure.component_id ===
              salaryComponents.find((c) => c.component_name === 'Professional Tax').component_id
              ? sum
              : sum + structure.amount,
          0
        );
        const totalDeductions = employeeSalaryStructure.reduce(
          (sum, structure) =>
            structure.component_id ===
              salaryComponents.find((c) => c.component_name === 'PF').component_id ||
            structure.component_id ===
              salaryComponents.find((c) => c.component_name === 'Professional Tax').component_id
              ? sum + structure.amount
              : sum,
          0
        );
        const netSalary = grossSalary - totalDeductions;

        const payslip = await queryInterface.bulkInsert(
          'payslips',
          [
            {
              payroll_id: payroll[0].payroll_id,
              employee_id: employee.employee_id,
              gross_salary: grossSalary,
              total_deductions: totalDeductions,
              net_salary: netSalary,
              created_at: new Date(),
              updated_at: new Date(),
            },
          ],
          { returning: true }
        );
        payslips.push(payslip[0]);

        for (const structure of employeeSalaryStructure) {
          payslipDetails.push({
            payslip_id: payslip[0].payslip_id,
            component_id: structure.component_id,
            amount: structure.amount,
            created_at: new Date(),
            updated_at: new Date(),
          });
        }
      }

      currentMonth++;
      if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
      }
    }
    await queryInterface.bulkInsert('payslip_details', payslipDetails);

    console.log(`Seeded ${payrollRecords.length} payroll records`);
    console.log(`Seeded ${payslips.length} payslips`);
    console.log(`Seeded ${payslipDetails.length} payslip details`);

    // 7. Performance Reviews
    const performanceReviews = [];
    for (const employee of employees) {
      const reviewDate = new Date(employee.join_date);
      reviewDate.setFullYear(reviewDate.getFullYear() + 1);
      while (reviewDate <= currentDate) {
        performanceReviews.push({
          employee_id: employee.employee_id,
          reviewer_id: faker.helpers.arrayElement(
            employees.filter((e) => e.employee_id !== employee.employee_id)
          ).employee_id,
          review_period_start: new Date(
            reviewDate.getFullYear() - 1,
            reviewDate.getMonth(),
            reviewDate.getDate()
          ),
          review_period_end: reviewDate,
          due_date: new Date(reviewDate.getTime() + 7 * 24 * 60 * 60 * 1000), // 7 days after review period end
          status: faker.helpers.arrayElement(['pending', 'completed']),
          overall_score: faker.number.float({ min: 1, max: 5, precision: 0.1 }),
          comments: faker.lorem.paragraph(),
          created_at: new Date(),
          updated_at: new Date(),
        });
        reviewDate.setFullYear(reviewDate.getFullYear() + 1);
      }
    }
    await queryInterface.bulkInsert('performance_reviews', performanceReviews);

    console.log(`Seeded ${performanceReviews.length} performance reviews`);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('performance_reviews', null, {});
    await queryInterface.bulkDelete('payslip_details', null, {});
    await queryInterface.bulkDelete('payslips', null, {});
    await queryInterface.bulkDelete('payroll', null, {});
    await queryInterface.bulkDelete('employee_salary_structure', null, {});
    await queryInterface.bulkDelete('salary_components', null, {});
    await queryInterface.bulkDelete('leave_requests', null, {});
    await queryInterface.bulkDelete('leave_types', null, {});
    await queryInterface.bulkDelete('attendance', null, {});
  },
};
