const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'api_endpoints',
      {
        endpoint_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the API endpoint',
        },
        path: {
          type: Sequelize.STRING(255),
          allowNull: false,
          comment: 'API endpoint path',
        },
        method: {
          type: Sequelize.STRING(10),
          allowNull: false,
          comment: 'HTTP method for the endpoint',
        },
        description: {
          type: Sequelize.TEXT,
          allowNull: true,
          comment: 'Description of the API endpoint',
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

    await queryInterface.addIndex('api_endpoints', ['path', 'method'], {
      name: 'idx_api_endpoints_path_method',
      unique: true,
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('api_endpoints');
  },
};
