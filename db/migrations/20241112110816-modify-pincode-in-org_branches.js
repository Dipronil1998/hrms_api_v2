const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await Promise.all([
      queryInterface.changeColumn(
        'org_branches',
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
        'org_branches', 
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
