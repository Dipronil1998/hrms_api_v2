const { Sequelize } = require('sequelize');

module.exports = {
  async up({ context: queryInterface }) {
    await queryInterface.createTable(
      'job_applications',
      {
        application_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
        },
        posting_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'job_postings',
            key: 'job_posting_id',
          },
        },
        dept_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'departments',
            key: 'dept_id',
          },
        },
        applicant_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'users',
            key: 'user_id',
          },
        },
        status: {
          type: Sequelize.ENUM('applied', 'reviewed', 'interview', 'offered', 'rejected'),
          allowNull: false,
          defaultValue: 'applied',
        },
        applied_date: {
          allowNull: false,
          type: Sequelize.DATE,
          defaultValue: Sequelize.fn('now'),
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
        tableName: 'skills',
        timestamps: true,
      }
    );
  },

  async async({ context: queryInterface }) {
    await queryInterface.dropTable('job_applications');
  },
};
