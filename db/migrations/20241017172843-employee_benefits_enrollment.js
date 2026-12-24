const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'employee_benefits_enrollment',
      {
        enrollment_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the benefits enrollment',
        },
        employee_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee enrolled in the plan',
        },
        plan_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'benefits_plans',
            key: 'plan_id',
          },
          comment: 'References the benefits plan',
        },
        enrollment_date: {
          type: Sequelize.DATE,
          allowNull: false,
          comment: 'Date when the employee enrolled in the plan',
        },
        status: {
          type: Sequelize.ENUM('Active', 'Inactive', 'Pending'),
          allowNull: false,
          defaultValue: 'Pending',
          comment: 'Status of the enrollment',
        },
        created_at: {
          type: Sequelize.DATE,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
          allowNull: false,
        },
        updated_at: {
          type: Sequelize.DATE,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
          allowNull: false,
        },
      },
      {
        schema: 'public',
      }
    );

    await queryInterface.addIndex('employee_benefits_enrollment', ['employee_id'], {
      name: 'idx_employee_benefits_enrollment_employee_id',
    });
    await queryInterface.addIndex('employee_benefits_enrollment', ['plan_id'], {
      name: 'idx_employee_benefits_enrollment_plan_id',
    });
    await queryInterface.addIndex('employee_benefits_enrollment', ['status'], {
      name: 'idx_employee_benefits_enrollment_status',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('employee_benefits_enrollment');
  },
};
