const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'custom_fields',
      {
        field_id: {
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
        field_name: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        field_type: {
          type: Sequelize.ENUM('text', 'number', 'date', 'dropdown', 'checkbox'),
          allowNull: false,
        },
        entity_type: {
          type: Sequelize.ENUM('employee', 'organization', 'payroll'),
          allowNull: false,
        },
        is_required: {
          type: Sequelize.BOOLEAN,
          allowNull: true,
          defaultValue: false,
        },
        field_config: {
          type: Sequelize.JSONB,
          allowNull: true,
        },
        is_visible: {
          type: Sequelize.BOOLEAN,
          allowNull: true,
          defaultValue: false,
        },
        display_order: {
          type: Sequelize.INTEGER,
          allowNull: true,
        },
        is_default: {
          type: Sequelize.BOOLEAN,
          allowNull: true,
          defaultValue: false,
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

    await queryInterface.addIndex('custom_fields', ['org_id'], {
      name: 'idx_custom_fields_org_id',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('custom_fields');
  },
};
