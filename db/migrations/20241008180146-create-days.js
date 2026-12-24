const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'days',
      {
        day_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the day',
        },
        day_name: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Full name of the day',
        },
        day_short_name: {
          type: Sequelize.CHAR(3),
          allowNull: false,
          comment: 'Short name (abbreviation) of the day',
        },
        is_weekday: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          comment: 'Indicates if the day is a weekday',
        },
      },
      {
        schema: 'public',
        timestamps: false,
      }
    );

    await queryInterface.addIndex('days', ['day_name'], {
      name: 'days_name_idx',
      unique: true,
    });

    await queryInterface.addIndex('days', ['day_short_name'], {
      name: 'days_short_name_idx',
      unique: true,
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('days');
  },
};
