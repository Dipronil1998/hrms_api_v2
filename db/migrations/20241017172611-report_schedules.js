const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'report_schedules',
      {
        schedule_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the report schedule',
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
          comment: 'References the organization this schedule belongs to',
        },
        report_name: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Name of the report to be generated',
        },
        schedule_type: {
          type: Sequelize.ENUM('Daily', 'Weekly', 'Monthly', 'Quarterly'),
          allowNull: false,
          comment: 'Frequency of the report generation',
        },
        next_run_date: {
          type: Sequelize.DATE,
          allowNull: false,
          comment: 'Next scheduled date for report generation',
        },
        recipients: {
          type: Sequelize.JSON,
          allowNull: false,
          comment: 'JSON array of email addresses to receive the report',
        },
        is_active: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: true,
          comment: 'Whether the schedule is currently active',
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

    await queryInterface.addIndex('report_schedules', ['org_id'], {
      name: 'idx_report_schedules_org_id',
    });
    await queryInterface.addIndex('report_schedules', ['next_run_date'], {
      name: 'idx_report_schedules_next_run_date',
    });
    await queryInterface.addIndex('report_schedules', ['is_active'], {
      name: 'idx_report_schedules_is_active',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('report_schedules');
  },
};
