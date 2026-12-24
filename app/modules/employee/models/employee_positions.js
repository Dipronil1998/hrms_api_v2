const { Model, DataTypes } = require('sequelize');

class EmployeePositions extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  EmployeePositions.init(
    {
      position_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      employee_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'employees',
          key: 'employee_id',
        },
      },
      dept_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'departments',
          key: 'dept_id',
        },
      },
      designation_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'designations',
          key: 'designation_id',
        },
      },
      start_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      end_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'EmployeePositions',
      tableName: 'employee_positions',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'employee_positions_pkey',
          unique: true,
          fields: [{ name: 'position_id' }],
        },
        {
          name: 'idx_employee_positions_employee_id',
          fields: [{ name: 'employee_id' }],
        },
      ],
    }
  );

  return EmployeePositions;
};
