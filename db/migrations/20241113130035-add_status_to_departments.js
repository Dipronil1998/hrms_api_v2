const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await Promise.all([
      queryInterface.addColumn(
        'departments',
        'status',
        {
          type: Sequelize.BOOLEAN,
          allowNull: true,
          defaultValue: false,
          comment: 'Indicates department is active or not (Yes / No)',
        },
        {
          schema: 'public',
        }
      ),
    ]);
  },

  down: async ({ context: queryInterface }) => {
    queryInterface.removeColumn('departments', 'status', { schema: 'public' });
  },
};
