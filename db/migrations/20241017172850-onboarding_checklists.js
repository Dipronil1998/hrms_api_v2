const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'onboarding_checklists',
      {
        checklist_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the onboarding checklist item',
        },
        employee_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee this checklist item belongs to',
        },
        task: {
          type: Sequelize.STRING(255),
          allowNull: false,
          comment: 'Description of the onboarding task',
        },
        comments: {
          type: Sequelize.TEXT,
          allowNull: true,
          comment: 'Description of the onboarding task',
        },
        status: {
          type: Sequelize.ENUM('Pending', 'In Progress', 'Completed'),
          allowNull: false,
          defaultValue: 'Pending',
          comment: 'Current status of the task',
        },
        due_date: {
          type: Sequelize.DATE,
          allowNull: true,
          comment: 'Due date for the task completion',
        },
        completed_date: {
          type: Sequelize.DATE,
          allowNull: true,
          comment: 'Date when the task was completed',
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

    await queryInterface.addIndex('onboarding_checklists', ['employee_id'], {
      name: 'idx_onboarding_checklists_employee_id',
    });

    await queryInterface.addIndex('onboarding_checklists', ['status'], {
      name: 'idx_onboarding_checklists_status',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('onboarding_checklists');
  },
};
