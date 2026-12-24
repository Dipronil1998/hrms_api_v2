const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'agent_branding',
      {
        branding_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
          comment: 'Unique identifier for the branding',
        },
        agent_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'agents',
            key: 'agent_id',
          },
          comment: 'References the agent for this branding',
        },
        company_name: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Company name for branding',
        },
        logo_url: {
          type: Sequelize.STRING(255),
          allowNull: true,
          comment: 'URL for the branding logo',
        },
        primary_color: {
          type: Sequelize.STRING(7),
          allowNull: true,
          comment: 'Primary color in HEX format',
        },
        secondary_color: {
          type: Sequelize.STRING(7),
          allowNull: true,
          comment: 'Secondary color in HEX format',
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

    await queryInterface.addIndex('agent_branding', ['agent_id'], {
      name: 'agent_branding_agent_id_idx',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('agent_branding');
  },
};
