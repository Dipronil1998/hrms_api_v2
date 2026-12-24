const { Model, DataTypes } = require('sequelize');

class Asset extends Model {
  // static associate(models) {}

  // Instance methods
  isAvailable() {
    return this.status === 'available';
  }

  calculateDepreciation(years) {
    if (!this.purchase_cost || !this.purchase_date) return null;
    const age = (new Date() - new Date(this.purchase_date)) / (365 * 24 * 60 * 60 * 1000);
    return Math.max(0, this.purchase_cost - (this.purchase_cost / years) * age);
  }
}

module.exports = (sequelize) => {
  Asset.init(
    {
      asset_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Unique identifier for the asset',
      },
      org_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'organizations',
          key: 'org_id',
        },
        comment: 'References the organization this asset belongs to',
      },
      category_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'asset_categories',
          key: 'category_id',
        },
        comment: 'References the category of this asset',
      },
      asset_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        comment: 'Name of the asset',
      },
      asset_code: {
        type: DataTypes.STRING(50),
        allowNull: true,
        comment: 'Unique code for the asset',
      },
      purchase_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
        comment: 'Date when the asset was purchased',
      },
      purchase_cost: {
        type: DataTypes.DECIMAL,
        allowNull: true,
        comment: 'Cost of the asset at purchase',
      },
      current_value: {
        type: DataTypes.DECIMAL,
        allowNull: true,
        comment: 'Current value of the asset',
      },
      status: {
        type: DataTypes.ENUM('available', 'assigned', 'maintenance', 'retired'),
        allowNull: false,
        comment: 'Current status of the asset',
      },
    },
    {
      sequelize,
      modelName: 'Asset',
      tableName: 'assets',
      schema: 'public',
      timestamps: true,
      underscored: true,

      hooks: {
        beforeCreate: async (asset) => {
          if (!asset.asset_code) {
            asset.asset_code = `AST-${Math.floor(100000 + Math.random() * 900000)}`;
          }
        },
        beforeUpdate: async (asset) => {
          if (asset.changed('purchase_cost') || asset.changed('purchase_date')) {
            asset.current_value = asset.calculateDepreciation(5); // Assuming 5-year depreciation
          }
        },
      },

      instanceMethods: {
        toJSON() {
          const values = { ...this.get() };
          values.isAvailable = this.isAvailable();
          values.depreciation = this.calculateDepreciation(5);
          return values;
        },
      },

      classMethods: {
        findAvailableAssets() {
          return this.findAll({
            where: { status: 'available' },
          });
        },
      },

      scopes: {
        available: {
          where: { status: 'available' },
        },
        withOrganization: {
          include: [{ association: 'organization' }],
        },
        withCategory: {
          include: [{ association: 'category' }],
        },
      },

      indexes: [
        {
          name: 'assets_pkey',
          unique: true,
          fields: [{ name: 'asset_id' }],
        },
        {
          name: 'assets_org_id_idx',
          fields: [{ name: 'org_id' }],
        },
        {
          name: 'assets_category_id_idx',
          fields: [{ name: 'category_id' }],
        },
        {
          name: 'assets_asset_code_idx',
          unique: true,
          fields: [{ name: 'asset_code' }],
        },
        {
          name: 'assets_status_idx',
          fields: [{ name: 'status' }],
        },
      ],
    }
  );

  return Asset;
};
