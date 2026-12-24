const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'gratuities',
      {
        gratuity_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the gratuity',
        },
        gratuity_act_no: {
          type: Sequelize.STRING(100),
          allowNull: false,
          unique: true,
          comment: 'Act number of the gratuity',
        },
        gratuity_type: {
          type: Sequelize.INTEGER,
          allowNull: true,
          comment: 'Identifier for the associated gratuity type',
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'organizations', // Ensure this matches your organization table
            key: 'org_id',
          },
          comment: 'Identifier for the associated organization',
        },
        coverage_date: {
          type: Sequelize.DATE,
          allowNull: true,
          comment: 'Date for which the gratuity coverage applies',
        },
        status: {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: true,
          comment: 'Status indicating if the gratuity is active',
        },
        created_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.NOW,
          comment: 'Timestamp when the gratuity was created',
        },
        updated_at: {
          type: Sequelize.DATE,
          allowNull: false,
          defaultValue: Sequelize.NOW,
          comment: 'Timestamp when the gratuity was last updated',
        },
      },
      {
        schema: 'public',
      }
    );

    await queryInterface.addIndex('gratuities', ['org_id'], {
      name: 'idx_gratuities_org_id',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('gratuities');
  },
};
