const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'ui_component_configs',
      {
        config_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        component_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'ui_components',
            key: 'component_id',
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
        config_data: {
          type: Sequelize.JSONB,
          allowNull: false,
        },
        is_active: {
          type: Sequelize.BOOLEAN,
          allowNull: true,
          defaultValue: true,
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

    await queryInterface.addIndex('ui_component_configs', ['org_id'], {
      name: 'idx_ui_component_configs_org_id',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('ui_component_configs');
  },
};
