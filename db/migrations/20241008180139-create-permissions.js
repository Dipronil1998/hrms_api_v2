const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'permissions',
      {
        permission_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the permission',
        },
        permission_name: {
          type: Sequelize.STRING,
          allowNull: false,
          unique: true,
          comment: 'Permission Name',
        },
        permission_group: {
          type: Sequelize.STRING(255),
          allowNull: false,
          comment: 'permission group',
        },
        description: {
          type: Sequelize.STRING,
          allowNull: true,
          unique: false,
          comment: 'permision description',
        },
        created_at: {
          type: Sequelize.DATE,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
          allowNull: false,
        },
        updated_at: {
          type: Sequelize.DATE,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
          allowNull: false,
        },
      },
      {
        schema: 'public',
      }
    );
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('permissions');
  },
};
