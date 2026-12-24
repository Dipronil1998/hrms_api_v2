const { Model, DataTypes } = require('sequelize');

class AssetCategory extends Model {
  // static associate(models) {}

  // Instance method
  getFullName() {
    return `${this.category_name} (ID: ${this.category_id})`;
  }
}

module.exports = (sequelize) => {
  AssetCategory.init(
    {
      category_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Unique identifier for the asset category',
      },
      org_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'organizations',
          key: 'org_id',
        },
        comment: 'References the organization this category belongs to',
      },
      category_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
        comment: 'Name of the asset category',
      },
    },
    {
      sequelize,
      modelName: 'AssetCategory',
      tableName: 'asset_categories',
      schema: 'public',
      timestamps: true,
      underscored: true,

      hooks: {
        beforeCreate: async (category) => {
          // Capitalize the first letter of each word in the category name
          category.category_name = category.category_name
            .split(' ')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
            .join(' ');
        },
      },

      instanceMethods: {
        toJSON() {
          const values = { ...this.get() };
          values.fullName = this.getFullName();
          return values;
        },
      },

      classMethods: {
        findByName(name) {
          return this.findOne({
            where: {
              category_name: name,
            },
          });
        },
      },

      scopes: {
        withOrganization: {
          include: [{ association: 'organization' }],
        },
        withAssets: {
          include: [{ association: 'assets' }],
        },
      },

      indexes: [
        {
          name: 'asset_categories_pkey',
          unique: true,
          fields: [{ name: 'category_id' }],
        },
        {
          name: 'asset_categories_org_id_idx',
          fields: [{ name: 'org_id' }],
        },
        {
          name: 'asset_categories_category_name_idx',
          fields: [{ name: 'category_name' }],
        },
      ],
    }
  );

  return AssetCategory;
};
