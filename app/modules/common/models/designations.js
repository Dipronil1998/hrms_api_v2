const { Model, DataTypes } = require('sequelize');

class Designations extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  Designations.init(
    {
      designation_id: {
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
      designation_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'Designations',
      tableName: 'designations',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'designations_pkey',
          unique: true,
          fields: [{ name: 'designation_id' }],
        },
      ],
    }
  );

  return Designations;
};
