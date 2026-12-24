const { Model, DataTypes } = require('sequelize');

class Subdomains extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  Subdomains.init(
    {
      subdomain_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      org_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'organizations',
          key: 'org_id',
        },
      },
      subdomain: {
        type: DataTypes.STRING(63),
        allowNull: false,
        unique: 'subdomains_subdomain_key',
        validate: {
          notEmpty: true,
          len: [1, 63],
          is: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        },
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: true,
      },
    },
    {
      sequelize,
      modelName: 'Subdomains',
      tableName: 'subdomains',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'subdomains_pkey',
          unique: true,
          fields: ['subdomain_id'],
        },
        {
          name: 'subdomains_subdomain_key',
          unique: true,
          fields: ['subdomain'],
        },
      ],
    }
  );

  return Subdomains;
};
