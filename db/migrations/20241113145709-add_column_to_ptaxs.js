const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await Promise.all([
      queryInterface.addColumn(
        'ptaxs',
        'to_year',
        {
          type: Sequelize.INTEGER,
          allowNull: true,
        },
        {
          schema: 'public',
        }
      ),
    ]);
  },

  down: async ({ context: queryInterface }) => {
    queryInterface.removeColumn('ptaxs', 'to_year', { schema: 'public' });
  },
};
