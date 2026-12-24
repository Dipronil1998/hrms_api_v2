const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'time_off_accrual_rules',
      {
        rule_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the time off accrual rule',
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
          comment: 'References the organization this rule applies to',
        },
        leave_type: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Type of leave this rule applies to',
        },
        accrual_rate: {
          type: Sequelize.FLOAT,
          allowNull: false,
          comment: 'Rate at which time off accrues (e.g., days per month)',
        },
        max_accrual: {
          type: Sequelize.FLOAT,
          allowNull: true,
          comment: 'Maximum amount of time off that can be accrued',
        },
        start_date: {
          type: Sequelize.DATE,
          allowNull: true,
          comment: 'Date from which this rule is effective',
        },
        end_date: {
          type: Sequelize.DATE,
          allowNull: true,
          comment: 'Date until which this rule is effective, if applicable',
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

    await queryInterface.addIndex('time_off_accrual_rules', ['org_id', 'leave_type'], {
      name: 'idx_time_off_accrual_rules_org_leave_type',
    });
    await queryInterface.addIndex('time_off_accrual_rules', ['start_date', 'end_date'], {
      name: 'idx_time_off_accrual_rules_date_range',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('time_off_accrual_rules');
  },
};
