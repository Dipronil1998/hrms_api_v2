const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'org_banks',
      {
        org_bank_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
        },
        bank_name: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        branch_contact: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        account_no: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        ifsc_no: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        account_type: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        is_primary: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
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
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('org_banks');
  },
};
