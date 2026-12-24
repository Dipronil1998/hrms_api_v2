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

    // 1. Employee Family Information
    const familyMembers = [];
    employees.forEach((employee) => {
      const memberCount = faker.number.int({ min: 0, max: 4 });
      for (let i = 0; i < memberCount; i++) {
        familyMembers.push({
          employee_id: employee.employee_id,
          name: faker.person.fullName(),
          relationship: faker.helpers.arrayElement(['Spouse', 'Child', 'Parent', 'Sibling']),
          date_of_birth: faker.date.past({ years: 50 }),
          aadhar_no: faker.number.int({ min: 100000000000, max: 999999999999 }).toString(),
          contact_no: faker.phone.number('+91 ##########'),
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    });
    await queryInterface.bulkInsert('employee_family', familyMembers);

    console.log(`Seeded ${familyMembers.length} family members`);

    // 2. Asset Categories
    const assetCategories = await queryInterface.bulkInsert(
      'asset_categories',
      organizations
        .map((org) => [
          {
            org_id: org.org_id,
            category_name: 'Computers',
            created_at: new Date(),
            updated_at: new Date(),
          },
          {
            org_id: org.org_id,
            category_name: 'Furniture',
            created_at: new Date(),
            updated_at: new Date(),
          },
          {
            org_id: org.org_id,
            category_name: 'Vehicles',
            created_at: new Date(),
            updated_at: new Date(),
          },
          {
            org_id: org.org_id,
            category_name: 'Office Equipment',
            created_at: new Date(),
            updated_at: new Date(),
          },
        ])
        .flat(),
      { returning: true }
    );

    console.log(`Seeded ${assetCategories.length} asset categories`);

    // 3. Assets
    const assets = [];
    assetCategories.forEach((category) => {
      const assetCount = faker.number.int({ min: 5, max: 20 });
      for (let i = 0; i < assetCount; i++) {
        assets.push({
          org_id: category.org_id,
          category_id: category.category_id,
          asset_name: faker.commerce.productName(),
          asset_code: faker.string.alphanumeric(10),
          purchase_date: faker.date.past({ years: 5 }),
          purchase_cost: faker.number.float({ min: 1000, max: 100000, precision: 2 }),
          current_value: faker.number.float({ min: 500, max: 90000, precision: 2 }),
          status: faker.helpers.arrayElement(['available', 'assigned', 'maintenance', 'retired']),
          created_at: new Date(),
          updated_at: new Date(),
        });
      }
    });
    await queryInterface.bulkInsert('assets', assets);

    console.log(`Seeded ${assets.length} assets`);

    // 4. Asset Assignments
    const assetAssignments = [];
    const assignedAssets = faker.helpers.arrayElements(
      assets.filter((a) => a.status === 'available'),
      Math.floor(assets.length * 0.7)
    );
    assignedAssets.forEach((asset) => {
      assetAssignments.push({
        asset_id: asset.asset_id,
        employee_id: faker.helpers.arrayElement(employees).employee_id,
        assigned_date: faker.date.recent(),
        return_date: faker.helpers.arrayElement([null, faker.date.future()]),
        created_at: new Date(),
        updated_at: new Date(),
      });
    });
    await queryInterface.bulkInsert('asset_assignments', assetAssignments);

    console.log(`Seeded ${assetAssignments.length} asset assignments`);

    // 5. Compliance Requirements
    const complianceRequirements = await queryInterface.bulkInsert(
      'compliance_requirements',
      organizations.flatMap((org) => [
        {
          description: 'Annual Tax Filing',
          due_date: faker.date.future(),
          status: faker.helpers.arrayElement(['pending', 'completed', 'overdue']),
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          description: 'Employee Health and Safety Training',
          due_date: faker.date.future(),
          status: faker.helpers.arrayElement(['pending', 'completed', 'overdue']),
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          description: 'Data Protection Compliance Audit',
          due_date: faker.date.future(),
          status: faker.helpers.arrayElement(['pending', 'completed', 'overdue']),
          created_at: new Date(),
          updated_at: new Date(),
        },
      ]),
      { returning: true }
    );

    console.log(`Seeded ${complianceRequirements.length} compliance requirements`);

    // 6. Employee Compliance Records
    const employeeCompliance = [];
    employees.forEach((employee) => {
      employeeCompliance.push({
        employee_id: employee.employee_id,
        compliance_type: 'EPF',
        identifier: `EPF${faker.number.int({ min: 100000, max: 999999 })}`,
        description: 'Employee Provident Fund',
        due_date: faker.date.future(),
        status: faker.helpers.arrayElement(['pending', 'completed', 'overdue']),
        additional_info: JSON.stringify({ contribution_rate: '12%' }),
        created_at: new Date(),
        updated_at: new Date(),
      });
      employeeCompliance.push({
        employee_id: employee.employee_id,
        compliance_type: 'ESI',
        identifier: `ESI${faker.number.int({ min: 1000000000, max: 9999999999 })}`,
        description: 'Employee State Insurance',
        due_date: faker.date.future(),
        status: faker.helpers.arrayElement(['pending', 'completed', 'overdue']),
        additional_info: JSON.stringify({ contribution_rate: '1.75%' }),
        created_at: new Date(),
        updated_at: new Date(),
      });
    });
    await queryInterface.bulkInsert('employee_compliance', employeeCompliance);

    console.log(`Seeded ${employeeCompliance.length} employee compliance records`);

    // 7. Org Branches
    const branches = await queryInterface.bulkInsert(
      'org_branches',
      organizations.flatMap((org) => [
        {
          org_id: org.org_id,
          branch_name: 'Head Office',
          contact_number: faker.phone.number('+91 ##########'),
          contact_person: faker.person.fullName(),
          address: faker.location.streetAddress(true),
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          org_id: org.org_id,
          branch_name: 'Regional Office',
          contact_number: faker.phone.number('+91 ##########'),
          contact_person: faker.person.fullName(),
          address: faker.location.streetAddress(true),
          created_at: new Date(),
          updated_at: new Date(),
        },
      ]),
      { returning: true }
    );

    console.log(`Seeded ${branches.length} org branches`);

    // 8. Shifts
    const shifts = await queryInterface.bulkInsert(
      'shifts',
      organizations.flatMap((org) => [
        {
          org_id: org.org_id,
          shift_name: 'Morning Shift',
          start_time: '09:00:00',
          end_time: '17:00:00',
          description: 'Standard day shift',
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          org_id: org.org_id,
          shift_name: 'Evening Shift',
          start_time: '17:00:00',
          end_time: '01:00:00',
          description: 'Evening shift for certain departments',
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          org_id: org.org_id,
          shift_name: 'Night Shift',
          start_time: '22:00:00',
          end_time: '06:00:00',
          description: 'Night shift for 24/7 operations',
          created_at: new Date(),
          updated_at: new Date(),
        },
      ]),
      { returning: true }
    );

    console.log(`Seeded ${shifts.length} shifts`);

    // 9. Employee Shifts
    const employeeShifts = [];
    employees.forEach((employee) => {
      const orgShifts = shifts.filter((s) => s.org_id === employee.org_id);
      employeeShifts.push({
        employee_id: employee.employee_id,
        shift_id: faker.helpers.arrayElement(orgShifts).shift_id,
        start_date: faker.date.recent(),
        end_date: faker.helpers.arrayElement([null, faker.date.future()]),
        created_at: new Date(),
        updated_at: new Date(),
      });
    });
    await queryInterface.bulkInsert('employee_shifts', employeeShifts);

    console.log(`Seeded ${employeeShifts.length} employee shifts`);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('employee_shifts', null, {});
    await queryInterface.bulkDelete('shifts', null, {});
    await queryInterface.bulkDelete('org_branches', null, {});
    await queryInterface.bulkDelete('employee_compliance', null, {});
    await queryInterface.bulkDelete('compliance_requirements', null, {});
    await queryInterface.bulkDelete('asset_assignments', null, {});
    await queryInterface.bulkDelete('assets', null, {});
    await queryInterface.bulkDelete('asset_categories', null, {});
    await queryInterface.bulkDelete('employee_family', null, {});
  },
};
