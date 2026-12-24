const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'months',
      {
        month_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the month',
        },
        month_name: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Full name of the month',
        },
        month_short_name: {
          type: Sequelize.CHAR(3),
          allowNull: false,
          comment: 'Short name (abbreviation) of the month',
        },
        month_number: {
          type: Sequelize.INTEGER,
          allowNull: false,
          comment: 'Numeric representation of the month (1-12)',
        },
      },
      {
        schema: 'public',
        timestamps: false,
      }
    );

    await queryInterface.addIndex('months', ['month_number'], {
      name: 'months_number_idx',
      unique: true,
    });

    await queryInterface.addIndex('months', ['month_name'], {
      name: 'months_name_idx',
      unique: true,
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('months');
  },
};
