const { Model, DataTypes } = require('sequelize');

class Departments extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  Departments.init(
    {
      dept_id: {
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
      dept_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'Departments',
      tableName: 'departments',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'departments_pkey',
          unique: true,
          fields: [{ name: 'dept_id' }],
        },
      ],
    }
  );

  return Departments;
};
