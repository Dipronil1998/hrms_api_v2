const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'organizations',
      {
        org_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        org_name: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        registration_type: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        industry_type: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        email: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        phone: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        landline: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        pan: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        is_allow_lwf: {
          type: Sequelize.BOOLEAN,
          allowNull: true,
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

    await queryInterface.addIndex('organizations', ['org_name'], {
      name: 'idx_organizations_org_name',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('organizations');
  },
};
