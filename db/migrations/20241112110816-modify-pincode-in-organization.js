const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await Promise.all([
      queryInterface.changeColumn(
        'organizations',
        'pincode',
        {
          type: Sequelize.STRING,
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
        'pincode', 
        {
          type: Sequelize.INTEGER,
          allowNull: true,
        }, 
        { schema: 'public' }
      ),
    ]);
  },
};
