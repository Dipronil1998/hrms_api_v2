const { Model, DataTypes } = require('sequelize');

class Organizations extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  Organizations.init(
    {
      org_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      org_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notEmpty: true,
          len: [1, 100],
        },
      },
      registration_type: {
        type: DataTypes.STRING(50),
        allowNull: true,
        validate: {
          len: [0, 50],
        },
      },
      industry_type: {
        type: DataTypes.STRING(50),
        allowNull: true,
        validate: {
          len: [0, 50],
        },
      },
      email: {
        type: DataTypes.STRING(100),
        allowNull: true,
        validate: {
          isEmail: true,
        },
      },
      phone: {
        type: DataTypes.STRING(20),
        allowNull: true,
        validate: {
          is: /^\+?[(]?[0-9]{3}[)]?[.\s-]?[0-9]{3}[.\s-]?[0-9]{4,6}$/,
        },
      },
      landline: {
        type: DataTypes.STRING(20),
        allowNull: true,
        validate: {
          is: /^[0-9]{10,}$/,
        },
      },
      pan: {
        type: DataTypes.STRING(20),
        allowNull: true,
        validate: {
          len: [0, 20],
        },
      },
    },
    {
      sequelize,
      modelName: 'Organizations',
      tableName: 'organizations',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'organizations_pkey',
          unique: true,
          fields: ['org_id'],
        },
      ],
    }
  );

  return Organizations;
};
