const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'generated_custom_reports',
      {
        report_id: {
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
        template_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'custom_report_templates',
            key: 'template_id',
          },
        },
        generated_by: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'users',
            key: 'user_id',
          },
        },
        report_data: {
          type: Sequelize.JSONB,
          allowNull: true,
        },
        generated_at: {
          type: Sequelize.DATE,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
          allowNull: true,
        },
      },
      {
        schema: 'public',
      }
    );

    await queryInterface.addIndex('generated_custom_reports', ['org_id'], {
      name: 'idx_generated_custom_reports_org_id',
    });

    await queryInterface.addIndex('generated_custom_reports', ['template_id'], {
      name: 'idx_generated_custom_reports_template_id',
    });

    await queryInterface.addIndex('generated_custom_reports', ['generated_by'], {
      name: 'idx_generated_custom_reports_generated_by',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('generated_custom_reports');
  },
};
