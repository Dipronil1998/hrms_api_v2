const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'role_permissions',
      {
        role_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'roles',
            key: 'role_id',
          },
        },
        permission_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'permissions',
            key: 'permission_id',
          },
        },
      },
      {
        schema: 'public',
      }
    );
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('role_permissions');
  },
};
