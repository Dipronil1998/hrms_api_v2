const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'generated_reports',
      {
        report_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        agent_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'agents',
            key: 'agent_id',
          },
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
            model: 'report_templates',
            key: 'template_id',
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
        timestamps: false,
      }
    );

    await queryInterface.addIndex('generated_reports', ['agent_id'], {
      name: 'idx_generated_reports_agent_id',
    });

    await queryInterface.addIndex('generated_reports', ['org_id'], {
      name: 'idx_generated_reports_org_id',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('generated_reports');
  },
};
