const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.addColumn(
      'org_owners',
      'phone',
      {
        type: Sequelize.BIGINT,
        allowNull: true,
      },
      {
        schema: 'public',
      }
    );
  },

  down: async ({ context: queryInterface }) => {
    queryInterface.removeColumn('org_owners', 'phone', { schema: 'public' });
  },
};
