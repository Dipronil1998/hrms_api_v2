const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'training_feedback',
      {
        feedback_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the training feedback',
        },
        training_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'trainings',
            key: 'training_id',
          },
          comment: 'References the training session',
        },
        employee_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee providing feedback',
        },
        rating: {
          type: Sequelize.INTEGER,
          allowNull: false,
          comment: 'Numeric rating for the training',
        },
        feedback: {
          type: Sequelize.TEXT,
          allowNull: true,
          comment: 'Detailed feedback about the training',
        },
        submitted_date: {
          type: Sequelize.DATE,
          allowNull: false,
          comment: 'Date when the feedback was submitted',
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

    await queryInterface.addIndex('training_feedback', ['training_id'], {
      name: 'idx_training_feedback_training_id',
    });
    await queryInterface.addIndex('training_feedback', ['employee_id'], {
      name: 'idx_training_feedback_employee_id',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('training_feedback');
  },
};
