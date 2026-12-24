const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'performance_metrics',
      {
        metric_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the performance metric',
        },
        employee_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
          comment: 'References the employee being evaluated',
        },
        review_date: {
          type: Sequelize.DATE,
          allowNull: false,
          comment: 'Date of the performance review',
        },
        productivity_score: {
          type: Sequelize.FLOAT,
          allowNull: true,
          comment: 'Productivity score of the employee',
        },
        quality_score: {
          type: Sequelize.FLOAT,
          allowNull: true,
          comment: 'Quality of work score of the employee',
        },
        attendance_score: {
          type: Sequelize.FLOAT,
          allowNull: true,
          comment: 'Attendance score of the employee',
        },
        teamwork_score: {
          type: Sequelize.FLOAT,
          allowNull: true,
          comment: 'Teamwork score of the employee',
        },
        comments: {
          type: Sequelize.TEXT,
          allowNull: true,
          comment: 'Additional comments on the performance',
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

    await queryInterface.addIndex('performance_metrics', ['employee_id'], {
      name: 'idx_performance_metrics_employee_id',
    });
    await queryInterface.addIndex('performance_metrics', ['review_date'], {
      name: 'idx_performance_metrics_review_date',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('performance_metrics');
  },
};
