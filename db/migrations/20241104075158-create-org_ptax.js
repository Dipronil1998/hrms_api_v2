const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'org_ptaxs',
      {
        org_ptax_id: {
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
        ptax_ec_code: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        ptax_rc_code: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        financial_year: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'ptaxs',
            key: 'ptax_id',
          },
        },
        state: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'indian_states',
            key: 'state_id',
          },
        },
        status: {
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
    await queryInterface.dropTable('org_ptaxs');
  },
};
