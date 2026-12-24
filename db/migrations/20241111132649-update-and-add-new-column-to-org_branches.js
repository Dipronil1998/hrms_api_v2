const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await Promise.all([
      queryInterface.addColumn(
        'org_banks',
        'branch_name',
        {
          type: Sequelize.STRING,
          allowNull: false,
        },
        {
          schema: 'public',
        }
      ),
      queryInterface.removeColumn(
        'org_banks', 
        'branch_contact',
        { schema: 'public' }
      ),
    ]);
  },

  down: async ({ context: queryInterface }) => {
    await Promise.all([
      queryInterface.removeColumn('org_banks', 'branch_name', { schema: 'public' }),
      queryInterface.addColumn(
        'org_banks',
        'branch_contact',
        {
          type: Sequelize.STRING,
          allowNull: true,
        },
        { schema: 'public' }
      ),
    ]);
  },
};
