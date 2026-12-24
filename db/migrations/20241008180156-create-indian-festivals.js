const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'indian_festivals',
      {
        festival_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        festival_name: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        is_national_holiday: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
        },
        typical_month: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'months',
            key: 'month_id',
          },
        },
      },
      {
        schema: 'public',
        timestamps: false,
      }
    );

    await queryInterface.addIndex('indian_festivals', ['is_national_holiday'], {
      name: 'idx_indian_festivals_is_national_holiday',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('indian_festivals');
  },
};
