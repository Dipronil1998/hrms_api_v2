const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'asset_categories',
      {
        category_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the asset category',
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
          comment: 'References the organization this category belongs to',
        },
        category_name: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Name of the asset category',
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

    await queryInterface.addIndex('asset_categories', ['org_id'], {
      name: 'asset_categories_org_id_idx',
    });

    await queryInterface.addIndex('asset_categories', ['category_name'], {
      name: 'asset_categories_category_name_idx',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('asset_categories');
  },
};
