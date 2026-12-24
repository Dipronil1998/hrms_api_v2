const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'org_owners',
      {
        owner_id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
        },
        name: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        designation: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        identity_no: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        pan: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        mobile_no: {
          type: Sequelize.STRING,
          allowNull: true,
        },
        email: {
          type: Sequelize.STRING,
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
        deleted_at: {
          type: Sequelize.DATE,
          allowNull: true,
        },
      },
      {
        schema: 'public',
      }
    );

    await queryInterface.addIndex('org_owners', ['org_id'], {
      name: 'idx_org_owners_org_id',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('org_owners');
  },
};
