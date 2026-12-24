const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'exit_interviews',
      {
        interview_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the exit interview',
        },
        employee_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee who is leaving',
        },
        exit_date: {
          type: Sequelize.DATE,
          allowNull: false,
          comment: 'Date when the employee is leaving the company',
        },
        reason_for_leaving: {
          type: Sequelize.STRING(255),
          allowNull: false,
          comment: 'Primary reason for the employee leaving',
        },
        interviewer_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee conducting the exit interview',
        },
        feedback: {
          type: Sequelize.TEXT,
          allowNull: true,
          comment: 'Detailed feedback from the exit interview',
        },
        recommendations: {
          type: Sequelize.TEXT,
          allowNull: true,
          comment: 'Recommendations based on the exit interview',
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

    await queryInterface.addIndex('exit_interviews', ['employee_id'], {
      name: 'idx_exit_interviews_employee_id',
    });

    await queryInterface.addIndex('exit_interviews', ['exit_date'], {
      name: 'idx_exit_interviews_exit_date',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('exit_interviews');
  },
};
