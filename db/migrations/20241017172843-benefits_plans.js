const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'benefits_plans',
      {
        plan_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the benefits plan',
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
          comment: 'References the organization offering this plan',
        },
        plan_name: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Name of the benefits plan',
        },
        description: {
          type: Sequelize.TEXT,
          allowNull: true,
          comment: 'Detailed description of the plan',
        },
        provider: {
          type: Sequelize.STRING,
          allowNull: true,
          comment: 'Provider of the benefits plan',
        },
        start_date: {
          type: Sequelize.DATE,
          allowNull: false,
          comment: 'Start date of the plan',
        },
        end_date: {
          type: Sequelize.DATE,
          allowNull: true,
          comment: 'End date of the plan, if applicable',
        },
        benefit_type: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        status: {
          type: Sequelize.ENUM('active', 'inactive'),
          allowNull: true,
          defaultValue: 'active',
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

    await queryInterface.addIndex('benefits_plans', ['org_id'], {
      name: 'idx_benefits_plans_org_id',
    });
    await queryInterface.addIndex('benefits_plans', ['start_date', 'end_date'], {
      name: 'idx_benefits_plans_date_range',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('benefits_plans');
  },
};
