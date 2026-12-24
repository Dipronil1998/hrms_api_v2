const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await Promise.all([
      queryInterface.addColumn(
        'org_branches',
        'status',
        {
          type: Sequelize.BOOLEAN,
          allowNull: true,
          comment: 'Indicates branch is active or not (Yes / No)',
        },
        {
          schema: 'public',
        }
      ),
    ]);
  },

  down: async ({ context: queryInterface }) => {
    queryInterface.removeColumn('org_branches', 'status', { schema: 'public' });
  },
};
