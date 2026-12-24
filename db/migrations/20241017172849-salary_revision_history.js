const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'salary_revision_history',
      {
        revision_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the salary revision',
        },
        employee_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee whose salary is being revised',
        },
        previous_salary: {
          type: Sequelize.DECIMAL(10, 2),
          allowNull: false,
          comment: 'Previous salary of the employee',
        },
        new_salary: {
          type: Sequelize.DECIMAL(10, 2),
          allowNull: false,
          comment: 'New salary of the employee after revision',
        },
        effective_date: {
          type: Sequelize.DATE,
          allowNull: false,
          comment: 'Date from which the new salary is effective',
        },
        reason: {
          type: Sequelize.STRING(255),
          allowNull: true,
          comment: 'Reason for the salary revision',
        },
        approved_by: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee who approved the revision',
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

    await queryInterface.addIndex('salary_revision_history', ['employee_id'], {
      name: 'idx_salary_revision_employee_id',
    });
    await queryInterface.addIndex('salary_revision_history', ['effective_date'], {
      name: 'idx_salary_revision_effective_date',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('salary_revision_history');
  },
};
