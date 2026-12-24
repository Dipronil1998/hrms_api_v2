const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await Promise.all([
      queryInterface.changeColumn(
        'epf_organizations',
        'epf_organization_country',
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
        'epf_organizations', 
        'epf_organization_country', 
        {
          type: Sequelize.INTEGER,
          allowNull: true,
        }, 
        { schema: 'public' }
      ),
    ]);
  },
};
