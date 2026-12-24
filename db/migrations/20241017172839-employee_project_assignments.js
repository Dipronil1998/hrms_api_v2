const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'employee_project_assignments',
      {
        assignment_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the project assignment',
        },
        project_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'projects',
            key: 'project_id',
          },
          comment: 'References the project',
        },
        employee_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the assigned employee',
        },
        role: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Role of the employee in the project',
        },
        start_date: {
          type: Sequelize.DATE,
          allowNull: false,
          comment: 'Start date of the assignment',
        },
        end_date: {
          type: Sequelize.DATE,
          allowNull: true,
          comment: 'End date of the assignment',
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

    await queryInterface.addIndex('employee_project_assignments', ['project_id'], {
      name: 'idx_employee_project_assignments_project_id',
    });
    await queryInterface.addIndex('employee_project_assignments', ['employee_id'], {
      name: 'idx_employee_project_assignments_employee_id',
    });
    await queryInterface.addIndex('employee_project_assignments', ['start_date', 'end_date'], {
      name: 'idx_employee_project_assignments_date_range',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('employee_project_assignments');
  },
};
