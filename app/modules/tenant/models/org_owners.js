const { Model, DataTypes } = require('sequelize');

class OrgOwners extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  OrgOwners.init(
    {
      owner_id: {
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
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notEmpty: true,
          len: [1, 100],
        },
      },
      designation: {
        type: DataTypes.STRING(50),
        allowNull: true,
        validate: {
          len: [0, 50],
        },
      },
      identity_no: {
        type: DataTypes.STRING(50),
        allowNull: true,
        validate: {
          len: [0, 50],
        },
      },
      pan: {
        type: DataTypes.STRING(20),
        allowNull: true,
        validate: {
          len: [0, 20],
        },
      },
      mobile_no: {
        type: DataTypes.STRING(20),
        allowNull: true,
        validate: {
          is: /^\+?[(]?[0-9]{3}[)]?[.\s-]?[0-9]{3}[.\s-]?[0-9]{4,6}$/,
        },
      },
      email: {
        type: DataTypes.STRING(100),
        allowNull: true,
        validate: {
          isEmail: true,
        },
      },
    },
    {
      sequelize,
      modelName: 'OrgOwners',
      tableName: 'org_owners',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'org_owners_pkey',
          unique: true,
          fields: ['owner_id'],
        },
      ],
    }
  );

  return OrgOwners;
};
