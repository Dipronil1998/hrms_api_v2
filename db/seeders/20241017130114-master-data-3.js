/* eslint-disable */
const { faker } = require('@faker-js/faker');
const bcrypt = require('bcrypt');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Fetch existing roles
    const roles = await queryInterface.sequelize.query('SELECT role_id, role_name FROM roles', {
      type: queryInterface.sequelize.QueryTypes.SELECT,
    });

    // Fetch existing agent
    const [agent] = await queryInterface.sequelize.query('SELECT agent_id FROM agents LIMIT 1', {
      type: queryInterface.sequelize.QueryTypes.SELECT,
    });

    // 1. Create Organizations
    const organizations = await queryInterface.bulkInsert(
      'organizations',
      Array.from({ length: 3 }, () => ({
        org_name: faker.company.name(),
        registration_type: faker.helpers.arrayElement([
          'Private Limited',
          'Public Limited',
          'LLP',
          'Proprietorship',
        ]),
        industry_type: faker.helpers.arrayElement([
          'IT',
          'Manufacturing',
          'Finance',
          'Healthcare',
          'Retail',
        ]),
        email: faker.internet.email(),
        phone: faker.phone.number('+91 ##########'),
        landline: faker.phone.number('011 ########'),
        pan: 'AAAAA0000A', // Generate a valid PAN format
        created_at: new Date(),
        updated_at: new Date(),
      })),
      { returning: true }
    );

    console.log(`Seeded ${organizations.length} organizations`);

    // 2. Create Departments for each organization
    const departments = [];
    for (const org of organizations) {
      const orgDepartments = await queryInterface.bulkInsert(
        'departments',
        ['HR', 'Finance', 'IT', 'Sales', 'Marketing'].map((deptName) => ({
          org_id: org.org_id,
          dept_name: deptName,
          created_at: new Date(),
          updated_at: new Date(),
        })),
        { returning: true }
      );
      departments.push(...orgDepartments);
    }

    console.log(`Seeded ${departments.length} departments`);

    // 3. Create Designations for each organization
    const designations = [];
    for (const org of organizations) {
      const orgDesignations = await queryInterface.bulkInsert(
        'designations',
        ['Manager', 'Senior Executive', 'Executive', 'Assistant', 'Intern'].map((desigName) => ({
          org_id: org.org_id,
          designation_name: desigName,
          created_at: new Date(),
          updated_at: new Date(),
        })),
        { returning: true }
      );
      designations.push(...orgDesignations);
    }

    console.log(`Seeded ${designations.length} designations`);

    // 4. Create Users and Employees for each organization
    const saltRounds = 10;
    for (const org of organizations) {
      // Create an HR Manager
      const hrManagerUser = await queryInterface.bulkInsert(
        'users',
        [
          {
            username: `hrmanager_${org.org_id}`,
            password: await bcrypt.hash('hrmanager123', saltRounds),
            email: `hrmanager_${org.org_id}@${org.org_name.toLowerCase().replace(/\s/g, '')}.com`,
            user_type: 'organization_admin',
            created_at: new Date(),
            updated_at: new Date(),
          },
        ],
        { returning: true }
      );

      const hrManagerEmployee = await queryInterface.bulkInsert(
        'employees',
        [
          {
            user_id: hrManagerUser[0].user_id,
            org_id: org.org_id,
            employee_code: `EMP${faker.number.int({ min: 1000, max: 9999 })}`,
            first_name: faker.person.firstName(),
            last_name: faker.person.lastName(),
            date_of_birth: faker.date.past({ years: 50, refDate: new Date('1990-01-01') }),
            gender: faker.helpers.arrayElement(['male', 'female', 'other']),
            blood_group: faker.helpers.arrayElement([
              'A+',
              'A-',
              'B+',
              'B-',
              'O+',
              'O-',
              'AB+',
              'AB-',
            ]),
            marital_status: faker.helpers.arrayElement([
              'single',
              'married',
              'divorced',
              'widowed',
            ]),
            join_date: faker.date.past({ years: 5 }),
            status: faker.helpers.arrayElement(['terminated', 'active', 'inactive', 'onboarding']),
            is_new_hire: false,
            created_at: new Date(),
            updated_at: new Date(),
          },
        ],
        { returning: true }
      );

      // Assign HR Manager role
      await queryInterface.bulkInsert('user_roles', [
        {
          user_id: hrManagerUser[0].user_id,
          role_id: roles.find((r) => r.role_name === 'HR Manager').role_id,
        },
      ]);

      // Create regular employees
      for (let i = 0; i < 20; i++) {
        const employeeUser = await queryInterface.bulkInsert(
          'users',
          [
            {
              username: `employee_${org.org_id}_${i}`,
              password: await bcrypt.hash('employee123', saltRounds),
              email: `employee_${org.org_id}_${i}@${org.org_name.toLowerCase().replace(/\s/g, '')}.com`,
              user_type: 'employee',
              created_at: new Date(),
              updated_at: new Date(),
            },
          ],
          { returning: true }
        );

        const employee = await queryInterface.bulkInsert(
          'employees',
          [
            {
              user_id: employeeUser[0].user_id,
              org_id: org.org_id,
              employee_code: `EMP${faker.number.int({ min: 1000, max: 9999 })}`,
              first_name: faker.person.firstName(),
              last_name: faker.person.lastName(),
              date_of_birth: faker.date.past({ years: 50, refDate: new Date('1990-01-01') }),
              gender: faker.helpers.arrayElement(['male', 'female', 'other']),
              blood_group: faker.helpers.arrayElement([
                'A+',
                'A-',
                'B+',
                'B-',
                'O+',
                'O-',
                'AB+',
                'AB-',
              ]),
              marital_status: faker.helpers.arrayElement([
                'single',
                'married',
                'divorced',
                'widowed',
              ]),
              join_date: faker.date.past({ years: 5 }),
              status: 'active',
              is_new_hire: false,
              created_at: new Date(),
              updated_at: new Date(),
            },
          ],
          { returning: true }
        );

        // Assign Employee role
        await queryInterface.bulkInsert('user_roles', [
          {
            user_id: employeeUser[0].user_id,
            role_id: roles.find((r) => r.role_name === 'Employee').role_id,
          },
        ]);

        // Create employee position
        await queryInterface.bulkInsert('employee_positions', [
          {
            employee_id: employee[0].employee_id,
            dept_id: faker.helpers.arrayElement(departments.filter((d) => d.org_id === org.org_id))
              .dept_id,
            designation_id: faker.helpers.arrayElement(
              designations.filter((d) => d.org_id === org.org_id)
            ).designation_id,
            salary_grade: faker.helpers.arrayElement(['A', 'B', 'C', 'D', 'E']),
            start_date: employee[0].join_date,
            position_title: faker.person.jobTitle(),
            created_at: new Date(),
            updated_at: new Date(),
          },
        ]);

        // Create employee contact
        await queryInterface.bulkInsert('employee_contacts', [
          {
            employee_id: employee[0].employee_id,
            address_type: 'present',
            address_line1: faker.location.streetAddress(),
            address_line2: faker.location.secondaryAddress(),
            city: faker.location.city(),
            state: faker.location.state(),
            country: 'India',
            pincode: faker.location.zipCode('#####'),
            phone: faker.phone.number('+91 ##########'),
            email: employeeUser[0].email,
            created_at: new Date(),
            updated_at: new Date(),
          },
        ]);
      }
    }

    console.log(`Seeded employees for ${organizations.length} organizations`);

    // 5. Link Agent to Organizations
    await queryInterface.bulkInsert(
      'agent_organizations',
      organizations.map((org) => ({
        agent_id: agent.agent_id,
        org_id: org.org_id,
        created_at: new Date(),
        updated_at: new Date(),
      }))
    );

    console.log(`Linked agent to ${organizations.length} organizations`);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('agent_organizations', null, {});
    await queryInterface.bulkDelete('employee_contacts', null, {});
    await queryInterface.bulkDelete('employee_positions', null, {});
    await queryInterface.bulkDelete('employees', null, {});
    await queryInterface.bulkDelete('user_roles', null, {});
    await queryInterface.bulkDelete('users', null, {});
    await queryInterface.bulkDelete('designations', null, {});
    await queryInterface.bulkDelete('departments', null, {});
    await queryInterface.bulkDelete('organizations', null, {});
  },
};
