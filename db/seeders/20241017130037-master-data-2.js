/* eslint-disable */
const { faker } = require('@faker-js/faker');
const bcrypt = require('bcrypt');

module.exports = {
  up: async (queryInterface) => {
    // 4. Create Users
    const saltRounds = 10;
    const users = await queryInterface.bulkInsert(
      'users',
      [
        {
          username: 'superadmin',
          password: await bcrypt.hash('superadmin123', saltRounds),
          email: 'superadmin@hrms.com',
          user_type: 'admin',
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          username: 'sysadmin',
          password: await bcrypt.hash('sysadmin123', saltRounds),
          email: 'sysadmin@hrms.com',
          user_type: 'admin',
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          username: 'agent1',
          password: await bcrypt.hash('agent123', saltRounds),
          email: 'agent1@hrms.com',
          user_type: 'agent',
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      { returning: true }
    );

    // 1. Create Permissions
    const permissions = await queryInterface.bulkInsert(
      'permissions',
      [
        {
          permission_name: 'view_employees',
          permission_group: 'employee',
          description: 'View employee details',
        },
        {
          permission_name: 'edit_employees',
          permission_group: 'employee',
          description: 'Edit employee details',
        },
        {
          permission_name: 'view_payroll',
          permission_group: 'payroll',
          description: 'View payroll information',
        },
        {
          permission_name: 'process_payroll',
          permission_group: 'payroll',
          description: 'Process payroll',
        },
        {
          permission_name: 'view_attendance',
          permission_group: 'attendance',
          description: 'View attendance records',
        },
        {
          permission_name: 'manage_leave',
          permission_group: 'leave',
          description: 'Manage leave requests',
        },
        {
          permission_name: 'view_reports',
          permission_group: 'reports',
          description: 'View HRMS reports',
        },
        {
          permission_name: 'manage_organization',
          permission_group: 'admin',
          description: 'Manage organization settings',
        },
        {
          permission_name: 'manage_roles',
          permission_group: 'admin',
          description: 'Manage user roles',
        },
        {
          permission_name: 'manage_permissions',
          permission_group: 'admin',
          description: 'Manage permissions',
        },
      ],
      { returning: true }
    );

    // 2. Create Roles
    const roles = await queryInterface.bulkInsert(
      'roles',
      [
        {
          role_name: 'Super Admin',
          description: 'Full system access',
          is_default: 'true',
          org_id: null,
          role_for: 'admin',
          created_by: 1,
        },
        {
          role_name: 'System Admin',
          description: 'System-wide administration',
          is_default: 'false',
          org_id: null,
          role_for: 'admin',
          created_by: 1,
        },
        {
          role_name: 'HR Manager',
          description: 'HR department head',
          is_default: 'false',
          org_id: null,
          role_for: 'organization_admin',
          created_by: 1,
        },
        {
          role_name: 'Employee',
          description: 'Regular employee',
          is_default: 'true',
          org_id: null,
          role_for: 'organization_admin',
          created_by: 1,
        },
        {
          role_name: 'Payroll Manager',
          description: 'Manages payroll',
          is_default: 'false',
          org_id: null,
          role_for: 'organization_admin',
          created_by: 1,
        },
        {
          role_name: 'Agent',
          description: 'External agent',
          is_default: 'true',
          org_id: null,
          role_for: 'agent',
          created_by: 1,
        },
        {
          role_name: 'Single',
          description: 'Single',
          is_default: 'true',
          org_id: null,
          role_for: 'single',
          created_by: 1,
        },
      ],
      { returning: true }
    );

    // 3. Assign Permissions to Roles
    const rolePermissions = [];
    roles.forEach((role) => {
      switch (role.role_name) {
        case 'Super Admin':
        case 'System Admin':
          permissions.forEach((permission) => {
            rolePermissions.push({
              role_id: role.role_id,
              permission_id: permission.permission_id,
            });
          });
          break;
        case 'HR Manager':
          permissions.forEach((permission) => {
            if (
              !['process_payroll', 'manage_roles', 'manage_permissions'].includes(
                permission.permission_name
              )
            ) {
              rolePermissions.push({
                role_id: role.role_id,
                permission_id: permission.permission_id,
              });
            }
          });
          break;
        case 'Employee':
          ['view_attendance', 'manage_leave'].forEach((permName) => {
            const perm = permissions.find((p) => p.permission_name === permName);
            rolePermissions.push({ role_id: role.role_id, permission_id: perm.permission_id });
          });
          break;
        case 'Payroll Manager':
          ['view_payroll', 'process_payroll'].forEach((permName) => {
            const perm = permissions.find((p) => p.permission_name === permName);
            rolePermissions.push({ role_id: role.role_id, permission_id: perm.permission_id });
          });
          break;
        case 'Agent':
          const viewReportsPerm = permissions.find((p) => p.permission_name === 'view_reports');
          rolePermissions.push({
            role_id: role.role_id,
            permission_id: viewReportsPerm.permission_id,
          });
          break;
        default:
      }
    });

    await queryInterface.bulkInsert('role_permissions', rolePermissions);

    // 5. Assign Roles to Users
    const userRoles = [
      {
        user_id: users[0].user_id,
        role_id: roles.find((r) => r.role_name === 'Super Admin').role_id,
      },
      {
        user_id: users[1].user_id,
        role_id: roles.find((r) => r.role_name === 'System Admin').role_id,
      },
      { user_id: users[2].user_id, role_id: roles.find((r) => r.role_name === 'Agent').role_id },
    ];

    await queryInterface.bulkInsert('user_roles', userRoles);

    // 6. Create Agents
    await queryInterface.bulkInsert(
      'agents',
      [
        {
          user_id: users[2].user_id,
          company_name: faker.company.name(),
          markup_percentage: faker.number.float({ min: 5, max: 20, precision: 0.1 }),
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      { returning: true }
    );
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('agents', null, {});
    await queryInterface.bulkDelete('user_roles', null, {});
    await queryInterface.bulkDelete('users', null, {});
    await queryInterface.bulkDelete('role_permissions', null, {});
    await queryInterface.bulkDelete('roles', null, {});
    await queryInterface.bulkDelete('permissions', null, {});
  },
};
