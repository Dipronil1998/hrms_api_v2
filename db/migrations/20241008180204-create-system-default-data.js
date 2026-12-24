const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'system_default_data',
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
        config_key: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        config_value: {
          type: Sequelize.JSONB,
          allowNull: false,
        },
        description: {
          type: Sequelize.TEXT,
          allowNull: true,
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

    await queryInterface.addIndex(
      'system_default_data',
      ['config_type', 'entity_type', 'config_key'],
      {
        name: 'idx_system_default_datas',
        unique: true,
      }
    );
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('system_default_data');
  },
};
