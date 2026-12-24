const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await Promise.all([
      queryInterface.changeColumn(
        'organizations',
        'date_of_org',
        {
          type: Sequelize.DATE,
          allowNull: true,
        },
        {
          schema: 'public',
        }
      ),
    ]);
  },

  down: async ({ context: queryInterface }) => {
    await Promise.all([
      queryInterface.changeColumn(
        'organizations', 
        'date_of_org', 
        {
          type: Sequelize.DATE,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
          allowNull: true,
        }, 
        { schema: 'public' }
      ),
    ]);
  },
};
