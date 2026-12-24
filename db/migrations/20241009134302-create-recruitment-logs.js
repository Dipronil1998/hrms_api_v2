const { Sequelize } = require('sequelize');

module.exports = {
  async up({ context: queryInterface }) {
    await queryInterface.createTable(
      'recruitment_logs',
      {
        log_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
        },
        job_posting_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'job_postings',
            key: 'job_posting_id',
          },
        },
        application_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'job_applications',
            key: 'application_id',
          },
        },
        action: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        performed_by: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'employees',
            key: 'employee_id',
          },
        },
        details: {
          type: Sequelize.TEXT,
          allowNull: true,
        },
      },
      {
        tableName: 'recruitment_logs',
        timestamps: true,
      }
    );
  },

  async async({ context: queryInterface }) {
    await queryInterface.dropTable('recruitment_logs');
  },
};
