const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await Promise.all([
      queryInterface.changeColumn(
        'org_branches',
        'date_of_est',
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
        'org_branches', 
        'date_of_est', 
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
