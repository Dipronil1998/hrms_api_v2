const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'compliance_settings',
      {
        setting_id: {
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
        compliance_type: {
          type: Sequelize.ENUM('EPF', 'ESI', 'PT', 'LWF', 'TDS'),
          allowNull: false,
        },
        is_applicable: {
          type: Sequelize.BOOLEAN,
          allowNull: true,
          defaultValue: false,
        },
        registration_number: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        effective_from: {
          type: Sequelize.DATEONLY,
          allowNull: true,
        },
        additional_info: {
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
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('compliance_settings');
  },
};
