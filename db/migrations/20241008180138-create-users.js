const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'users',
      {
        user_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the user',
        },
        username: {
          type: Sequelize.STRING,
          allowNull: false,
          unique: true,
          comment: 'Username for login',
        },
        password: {
          type: Sequelize.STRING(255),
          allowNull: false,
          comment: 'Hashed password',
        },
        email: {
          type: Sequelize.STRING,
          allowNull: false,
          unique: true,
          comment: "User's email address",
        },
        user_type: {
          type: Sequelize.ENUM('admin', 'agent', 'organization_admin', 'employee', 'single'),
          allowNull: false,
          comment: 'Type of user',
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

    await queryInterface.addIndex('users', ['user_type'], {
      name: 'idx_users_user_type',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('users');
  },
};
