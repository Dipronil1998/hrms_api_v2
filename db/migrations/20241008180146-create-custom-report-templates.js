const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'custom_report_templates',
      {
        template_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
        },
        name: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        description: {
          type: Sequelize.TEXT,
          allowNull: true,
        },
        report_type: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        columns: {
          type: Sequelize.JSONB,
          allowNull: false,
        },
        filters: {
          type: Sequelize.JSONB,
          allowNull: true,
        },
        sort_order: {
          type: Sequelize.JSONB,
          allowNull: true,
        },
        grouping: {
          type: Sequelize.JSONB,
          allowNull: true,
        },
        chart_config: {
          type: Sequelize.JSONB,
          allowNull: true,
        },
        created_by: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'users',
            key: 'user_id',
          },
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

    await queryInterface.addIndex('custom_report_templates', ['org_id'], {
      name: 'idx_custom_report_templates_org_id',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('custom_report_templates');
  },
};
