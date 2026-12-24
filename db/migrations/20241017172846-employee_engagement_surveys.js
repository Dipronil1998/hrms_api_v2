const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'employee_engagement_surveys',
      {
        survey_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the survey response',
        },
        employee_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee who took the survey',
        },
        survey_date: {
          type: Sequelize.DATE,
          allowNull: false,
          comment: 'Date when the survey was taken',
        },
        question: {
          type: Sequelize.TEXT,
          allowNull: false,
          comment: 'Survey question',
        },
        response: {
          type: Sequelize.INTEGER,
          allowNull: false,
          comment: 'Numeric response to the question',
        },
        comments: {
          type: Sequelize.TEXT,
          allowNull: true,
          comment: 'Any additional comments provided',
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

    await queryInterface.addIndex('employee_engagement_surveys', ['employee_id'], {
      name: 'idx_employee_engagement_surveys_employee_id',
    });
    await queryInterface.addIndex('employee_engagement_surveys', ['survey_date'], {
      name: 'idx_employee_engagement_surveys_survey_date',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('employee_engagement_surveys');
  },
};
