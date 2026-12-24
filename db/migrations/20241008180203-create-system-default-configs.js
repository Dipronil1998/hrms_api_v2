const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'system_default_configs',
      {
        config_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        config_type: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        entity_type: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        config_data: {
          type: Sequelize.JSONB,
          allowNull: false,
        },
        version: {
          type: Sequelize.INTEGER,
          allowNull: false,
          defaultValue: 1,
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

    await queryInterface.addIndex('system_default_configs', ['config_type', 'entity_type'], {
      name: 'idx_system_default_configs_type',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('system_default_configs');
  },
};
