const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'indian_time_zones',
      {
        zone_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        zone_name: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        utc_offset: {
          type: Sequelize.STRING(6),
          allowNull: false,
        },
      },
      {
        schema: 'public',
        timestamps: false,
      }
    );
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('indian_time_zones');
  },
};
