const { Model, DataTypes } = require('sequelize');

class Designation extends Model {}

module.exports = (sequelize) => {
  Designation.init(
    {
      designation_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Unique identifier for the designation',
      },
      designation_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
        comment: 'name for designation',
      },
      org_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: 'org_id for designation',
      },
    },
    {
      sequelize,
      modelName: 'Designation',
      tableName: 'designations',
      schema: 'public',
      timestamps: true,
      underscored: true,
    }
  );

  return Designation;
};
