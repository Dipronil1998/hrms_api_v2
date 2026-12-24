const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'custom_field_values',
      {
        value_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        field_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'custom_fields',
            key: 'field_id',
          },
        },
        entity_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
        },
        field_value: {
          type: Sequelize.JSONB,
          allowNull: true,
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

    await queryInterface.addIndex('custom_field_values', ['entity_id'], {
      name: 'idx_custom_field_values_entity_id',
    });

    await queryInterface.addIndex('custom_field_values', ['field_id'], {
      name: 'idx_custom_field_values_field_id',
    });

    await queryInterface.addIndex('custom_field_values', ['field_value'], {
      name: 'idx_custom_field_values_field_value',
      using: 'gin',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('custom_field_values');
  },
};
