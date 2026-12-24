const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'ptaxs',
      {
        ptax_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        year: {
          type: Sequelize.INTEGER,
          allowNull: false,
        },
        min_gross_salary: {
          type: Sequelize.INTEGER,
          allowNull: true,
        },
        max_gross_salary: {
          type: Sequelize.INTEGER,
          allowNull: true,
        },
        min_tax_amount: {
          type: Sequelize.INTEGER,
          allowNull: true,
        },
        max_tax_amount: {
          type: Sequelize.INTEGER,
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
    await queryInterface.dropTable('ptaxs');
  },
};
