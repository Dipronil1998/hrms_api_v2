const { Model, DataTypes } = require('sequelize');

class OrgBranches extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  OrgBranches.init(
    {
      branch_id: {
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
      branch_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notEmpty: true,
          len: [1, 100],
        },
      },
      contact_number: {
        type: DataTypes.STRING(20),
        allowNull: true,
        validate: {
          is: /^\+?[(]?[0-9]{3}[)]?[.\s-]?[0-9]{3}[.\s-]?[0-9]{4,6}$/,
        },
      },
      contact_person: {
        type: DataTypes.STRING(100),
        allowNull: true,
        validate: {
          len: [0, 100],
        },
      },
      address: {
        type: DataTypes.STRING(255),
        allowNull: true,
        validate: {
          len: [0, 255],
        },
      },
    },
    {
      sequelize,
      modelName: 'OrgBranches',
      tableName: 'org_branches',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'org_branches_pkey',
          unique: true,
          fields: ['branch_id'],
        },
      ],
    }
  );

  return OrgBranches;
};
