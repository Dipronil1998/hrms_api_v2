const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'weeks',
      {
        week_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the week',
        },
        week_number: {
          type: Sequelize.INTEGER,
          allowNull: false,
          comment: 'Numeric representation of the week (1-52/53)',
        },
      },
      {
        schema: 'public',
        timestamps: false,
      }
    );

    await queryInterface.addIndex('weeks', ['week_number'], {
      name: 'weeks_number_idx',
      unique: true,
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('weeks');
  },
};
