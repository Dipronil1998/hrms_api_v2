const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'assets',
      {
        asset_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the asset',
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'organizations',
            key: 'org_id',
          },
          comment: 'References the organization this asset belongs to',
        },
        category_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'asset_categories',
            key: 'category_id',
          },
          comment: 'References the category of this asset',
        },
        current_holder: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'users',
            key: 'user_id',
          },
          comment: 'References the category of this asset',
        },
        asset_name: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Name of the asset',
        },
        asset_code: {
          type: Sequelize.STRING,
          allowNull: true,
          comment: 'Unique code for the asset',
        },
        purchase_date: {
          type: Sequelize.DATEONLY,
          allowNull: true,
          comment: 'Date when the asset was purchased',
        },
        purchase_cost: {
          type: Sequelize.DECIMAL,
          allowNull: true,
          comment: 'Cost of the asset at purchase',
        },
        current_value: {
          type: Sequelize.DECIMAL,
          allowNull: true,
          comment: 'Current value of the asset',
        },
        status: {
          type: Sequelize.ENUM('available', 'assigned', 'maintenance', 'retired'),
          allowNull: false,
          comment: 'Current status of the asset',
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

    await queryInterface.addIndex('assets', ['org_id'], {
      name: 'assets_org_id_idx',
    });

    await queryInterface.addIndex('assets', ['category_id'], {
      name: 'assets_category_id_idx',
    });

    await queryInterface.addIndex('assets', ['asset_code'], {
      name: 'assets_asset_code_idx',
      unique: true,
    });

    await queryInterface.addIndex('assets', ['status'], {
      name: 'assets_status_idx',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('assets');
  },
};
