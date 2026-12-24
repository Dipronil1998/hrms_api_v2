/* eslint-disable */
const { PrismaClient } = require('@prisma/client');
const bcrypt = require("bcrypt");
const { faker } = ('@faker-js/faker');

const prisma = new PrismaClient();

async function main() {
  const saltRounds = 10;
  // 1. Basic Master Data

  // Days
  const days = [
    { dayName: 'Monday', dayShortName: 'MON', isWeekday: true },
    { dayName: 'Tuesday', dayShortName: 'TUE', isWeekday: true },
    { dayName: 'Wednesday', dayShortName: 'WED', isWeekday: true },
    { dayName: 'Thursday', dayShortName: 'THU', isWeekday: true },
    { dayName: 'Friday', dayShortName: 'FRI', isWeekday: true },
    { dayName: 'Saturday', dayShortName: 'SAT', isWeekday: false },
    { dayName: 'Sunday', dayShortName: 'SUN', isWeekday: false },
  ];

  for (const day of days) {
    await prisma.days.upsert({
      where: { dayShortName: day.dayShortName },
      update: {},
      create: day,
    });
  }

  // Months
  const months = [
    { monthName: 'January', monthShortName: 'JAN', monthNumber: 1 },
    { monthName: 'February', monthShortName: 'FEB', monthNumber: 2 },
    { monthName: 'March', monthShortName: 'MAR', monthNumber: 3 },
    { monthName: 'April', monthShortName: 'APR', monthNumber: 4 },
    { monthName: 'May', monthShortName: 'MAY', monthNumber: 5 },
    { monthName: 'June', monthShortName: 'JUN', monthNumber: 6 },
    { monthName: 'July', monthShortName: 'JUL', monthNumber: 7 },
    { monthName: 'August', monthShortName: 'AUG', monthNumber: 8 },
    { monthName: 'September', monthShortName: 'SEP', monthNumber: 9 },
    { monthName: 'October', monthShortName: 'OCT', monthNumber: 10 },
    { monthName: 'November', monthShortName: 'NOV', monthNumber: 11 },
    { monthName: 'December', monthShortName: 'DEC', monthNumber: 12 },
  ];

  for (const month of months) {
    await prisma.months.upsert({
      where: { monthNumber: month.monthNumber },
      update: {},
      create: month,
    });
  }

  // Weeks
  for (let i = 1; i <= 53; i++) {
    await prisma.weeks.upsert({
      where: { week_number: i },
      update: {},
      create: { week_number: i },
    });
  }

  // 2. India-specific Master Data

  // Indian States
  const indianStates = [
    {
      stateName: 'Maharashtra',
      stateCode: 'MH',
      isUnionTerritory: false,
      capitalCity: 'Mumbai',
    },
    {
      stateName: 'Karnataka',
      stateCode: 'KA',
      isUnionTerritory: false,
      capitalCity: 'Bengaluru',
    },
    // ... (remaining states)
  ];

  for (const state of indianStates) {
    await prisma.indianStates.upsert({
      where: { stateCode: state.stateCode },
      update: {},
      create: state,
    });
  }

  // Indian Languages
  const indianLanguages = [
    { languageName: 'Hindi', isOfficial: true },
    { languageName: 'English', isOfficial: true },
    { languageName: 'Bengali', isOfficial: false },
    { languageName: 'Marathi', isOfficial: false },
    { languageName: 'Telugu', isOfficial: false },
    { languageName: 'Tamil', isOfficial: false },
  ];

  for (const language of indianLanguages) {
    await prisma.indianLanguages.upsert({
      where: { languageName: language.languageName },
      update: {},
      create: language,
    });
  }

  // Indian Time Zones
  await prisma.indianTimeZones.upsert({
    where: { zoneName: 'India Standard Time' },
    update: {},
    create: {
      zoneName: 'India Standard Time',
      utcOffset: '+05:30',
    },
  });

  // 3. HRMS-specific Master Data

  // Document Types
  const documentTypes = [
    { typeName: 'Aadhar Card', isMandatory: true },
    { typeName: 'PAN Card', isMandatory: true },
    { typeName: 'Passport', isMandatory: false },
    { typeName: 'Driving License', isMandatory: false },
    { typeName: 'Voter ID', isMandatory: false },
    { typeName: 'Education Certificates', isMandatory: true },
    { typeName: 'Experience Letters', isMandatory: false },
  ];

  for (const docType of documentTypes) {
    await prisma.documentTypes.upsert({
      where: { typeName: docType.typeName },
      update: {},
      create: docType,
    });
  }

  // Skills
  const skills = [
    { skillName: 'Java Programming', skillType: 'Technical' },
    { skillName: 'Python Programming', skillType: 'Technical' },
    { skillName: 'Project Management', skillType: 'Soft Skill' },
    { skillName: 'Communication', skillType: 'Soft Skill' },
    { skillName: 'Data Analysis', skillType: 'Technical' },
    { skillName: 'Leadership', skillType: 'Soft Skill' },
  ];

  for (const skill of skills) {
    await prisma.skills.upsert({
      where: { skillName: skill.skillName },
      update: {},
      create: skill,
    });
  }

  // HRMS Default Values
  const hrmsDefaults = [
    {
      segment: 'Leave',
      category: 'Annual',
      key: 'CasualLeave',
      value: '12',
      dataType: 'number',
      description: 'Default annual casual leave',
    },
    {
      segment: 'Leave',
      category: 'Annual',
      key: 'SickLeave',
      value: '7',
      dataType: 'number',
      description: 'Default annual sick leave',
    },
    {
      segment: 'Payroll',
      category: 'Tax',
      key: 'TaxRate',
      value: '0.1',
      dataType: 'decimal',
      description: 'Default tax rate',
    },
    {
      segment: 'Attendance',
      category: 'WorkHours',
      key: 'DailyHours',
      value: '8',
      dataType: 'number',
      description: 'Default daily work hours',
    },
  ];

  for (const defaultValue of hrmsDefaults) {
    await prisma.hrmsDefaultValues.upsert({
      where: {
        segment_category_key: {
          segment: defaultValue.segment,
          category: defaultValue.category,
          key: defaultValue.key,
        },
      },
      update: {},
      create: defaultValue,
    });
  }

  // 4. Time-dependent Master Data

  // Financial Years
  const currentYear = new Date().getFullYear();
  for (let i = 0; i < 5; i++) {
    const fyCode = `FY${(currentYear + i).toString().slice(-2)}${(currentYear + i + 1).toString().slice(-2)}`;
    await prisma.financialYears.upsert({
      where: { fyCode },
      update: {},
      create: {
        fyStartDate: new Date(`${currentYear + i}-04-01`),
        fyEndDate: new Date(`${currentYear + i + 1}-03-31`),
        fyCode,
      },
    });
  }

  // Bank Holidays
  const bankHolidays = [
    {
      holidayDate: new Date('2023-01-26'),
      holidayName: 'Republic Day',
      holidayType: 'National',
    },
    {
      holidayDate: new Date('2023-08-15'),
      holidayName: 'Independence Day',
      holidayType: 'National',
    },
    {
      holidayDate: new Date('2023-10-02'),
      holidayName: 'Gandhi Jayanti',
      holidayType: 'National',
    },
    {
      holidayDate: new Date('2023-12-25'),
      holidayName: 'Christmas',
      holidayType: 'National',
    },
  ];

  for (const holiday of bankHolidays) {
    await prisma.bankHolidays.upsert({
      where: {
        holidayDate_holidayName: {
          holidayDate: holiday.holidayDate,
          holidayName: holiday.holidayName,
        },
      },
      update: {},
      create: holiday,
    });
  }

  // Indian Festivals
  const indianFestivals = [
    { festivalName: 'Diwali', isNationalHoliday: true, typicalMonth: 10 },
    { festivalName: 'Holi', isNationalHoliday: true, typicalMonth: 3 },
    { festivalName: 'Independence Day', isNationalHoliday: true, typicalMonth: 8 },
    { festivalName: 'Republic Day', isNationalHoliday: true, typicalMonth: 1 },
    { festivalName: 'Gandhi Jayanti', isNationalHoliday: true, typicalMonth: 10 },
  ];

  for (const festival of indianFestivals) {
    await prisma.indianFestivals.upsert({
      where: { festivalName: festival.festivalName },
      update: {},
      create: festival,
    });
  }

  // 1. Create Users
  const superadmin = await prisma.user.create({
    data: {
      username: 'superadmin',
      password: await bcrypt.hash('superadmin123', saltRounds),
      email: 'superadmin@hrms.com',
      userType: 'admin',
    },
  });

  const sysadmin = await prisma.user.create({
    data: {
      username: 'sysadmin',
      password: await bcrypt.hash('sysadmin123', saltRounds),
      email: 'sysadmin@hrms.com',
      userType: 'admin',
    },
  });

  const agent = await prisma.user.create({
    data: {
      username: 'agent1',
      password: await bcrypt.hash('agent123', saltRounds),
      email: 'agent1@hrms.com',
      userType: 'agent',
    },
  });

  // 2. Create Permissions
  const permissions = await Promise.all([
    prisma.permission.create({
      data: {
        permissionName: 'view_employees',
        permissionGroup: 'employee',
        description: 'View employee details',
      },
    }),
    prisma.permission.create({
      data: {
        permissionName: 'edit_employees',
        permissionGroup: 'employee',
        description: 'Edit employee details',
      },
    }),
    prisma.permission.create({
      data: {
        permissionName: 'view_payroll',
        permissionGroup: 'payroll',
        description: 'View payroll information',
      },
    }),
    prisma.permission.create({
      data: {
        permissionName: 'process_payroll',
        permissionGroup: 'payroll',
        description: 'Process payroll',
      },
    }),
    prisma.permission.create({
      data: {
        permissionName: 'view_attendance',
        permissionGroup: 'attendance',
        description: 'View attendance records',
      },
    }),
    prisma.permission.create({
      data: {
        permissionName: 'manage_leave',
        permissionGroup: 'leave',
        description: 'Manage leave requests',
      },
    }),
    prisma.permission.create({
      data: {
        permissionName: 'view_reports',
        permissionGroup: 'reports',
        description: 'View HRMS reports',
      },
    }),
    prisma.permission.create({
      data: {
        permissionName: 'manage_organization',
        permissionGroup: 'admin',
        description: 'Manage organization settings',
      },
    }),
    prisma.permission.create({
      data: {
        permissionName: 'manage_roles',
        permissionGroup: 'admin',
        description: 'Manage user roles',
      },
    }),
    prisma.permission.create({
      data: {
        permissionName: 'manage_permissions',
        permissionGroup: 'admin',
        description: 'Manage permissions',
      },
    }),
  ]);

  // 3. Create Roles
  const roles = {
    superAdmin: await prisma.role.create({
      data: {
        roleName: 'Super Admin',
        description: 'Full system access',
        isDefault: true,
        orgId: null,
        roleFor: 'admin',
        createdBy: superadmin.id,
      },
    }),
    sysAdmin: await prisma.role.create({
      data: {
        roleName: 'System Admin',
        description: 'System-wide administration',
        isDefault: false,
        orgId: null,
        roleFor: 'admin',
        createdBy: superadmin.id,
      },
    }),
    hrManager: await prisma.role.create({
      data: {
        roleName: 'HR Manager',
        description: 'HR department head',
        isDefault: false,
        orgId: null,
        roleFor: 'organization_admin',
        createdBy: superadmin.id,
      },
    }),
    employee: await prisma.role.create({
      data: {
        roleName: 'Employee',
        description: 'Regular employee',
        isDefault: true,
        orgId: null,
        roleFor: 'organization_admin',
        createdBy: superadmin.id,
      },
    }),
    payrollManager: await prisma.role.create({
      data: {
        roleName: 'Payroll Manager',
        description: 'Manages payroll',
        isDefault: false,
        orgId: null,
        roleFor: 'organization_admin',
        createdBy: superadmin.id,
      },
    }),
    agent: await prisma.role.create({
      data: {
        roleName: 'Agent',
        description: 'External agent',
        isDefault: true,
        orgId: null,
        roleFor: 'agent',
        createdBy: superadmin.id,
      },
    }),
    director: await prisma.role.create({
      data: {
        roleName: 'Director',
        description: 'Director',
        isDefault: true,
        orgId: null,
        roleFor: 'director',
        createdBy: superadmin.id,
      },
    }),
  };

  // 4. Assign Permissions to Roles
  // Super Admin & System Admin - all permissions
  for (const role of [roles.superAdmin, roles.sysAdmin]) {
    await Promise.all(
      permissions.map((permission) =>
        prisma.rolePermissions.create({
          data: {
            roleId: role.id,
            permissionId: permission.id,
          },
        })
      )
    );
  }

  // HR Manager - all except process_payroll, manage_roles, manage_permissions
  const hrManagerPermissions = permissions.filter(
    (p) => !['process_payroll', 'manage_roles', 'manage_permissions'].includes(p.permissionName)
  );
  await Promise.all(
    hrManagerPermissions.map((permission) =>
      prisma.rolePermissions.create({
        data: {
          roleId: roles.hrManager.id,
          permissionId: permission.id,
        },
      })
    )
  );

  // Employee - view_attendance, manage_leave
  const employeePermissions = permissions.filter((p) =>
    ['view_attendance', 'manage_leave'].includes(p.permissionName)
  );
  await Promise.all(
    employeePermissions.map((permission) =>
      prisma.rolePermissions.create({
        data: {
          roleId: roles.employee.id,
          permissionId: permission.id,
        },
      })
    )
  );

  // Payroll Manager - view_payroll, process_payroll
  const payrollPermissions = permissions.filter((p) =>
    ['view_payroll', 'process_payroll'].includes(p.permissionName)
  );
  await Promise.all(
    payrollPermissions.map((permission) =>
      prisma.rolePermissions.create({
        data: {
          roleId: roles.payrollManager.id,
          permissionId: permission.id,
        },
      })
    )
  );

  // Agent - view_reports only
  const viewReportsPermission = permissions.find((p) => p.permissionName === 'view_reports');
  await prisma.rolePermissions.create({
    data: {
      roleId: roles.agent.id,
      permissionId: viewReportsPermission.id,
    },
  });

  // 5. Assign Roles to Users
  await prisma.userRoles.create({
    data: {
      userId: superadmin.id,
      roleId: roles.superAdmin.id,
    },
  });

  await prisma.userRoles.create({
    data: {
      userId: sysadmin.id,
      roleId: roles.sysAdmin.id,
    },
  });

  await prisma.userRoles.create({
    data: {
      userId: agent.id,
      roleId: roles.agent.id,
    },
  });

  // 6. Create Agent
  await prisma.agent.create({
    data: {
      userId: agent.id,
      companyName: faker.company.name(),
      markupPercentage: faker.number.float({ min: 5, max: 20, precision: 0.1 }),
    },
  });


}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
