const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'financial_years',
      {
        fy_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        fy_start_date: {
          type: Sequelize.DATEONLY,
          allowNull: false,
        },
        fy_end_date: {
          type: Sequelize.DATEONLY,
          allowNull: false,
        },
        fy_code: {
          type: Sequelize.STRING(7),
          allowNull: false,
        },
      },
      {
        schema: 'public',
        timestamps: false,
      }
    );

    await queryInterface.addIndex('financial_years', ['fy_code'], {
      name: 'idx_financial_years_fy_code',
      unique: true,
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('financial_years');
  },
};
