const { Model, DataTypes } = require('sequelize');

class EmployeeGoal extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  EmployeeGoal.init(
    {
      leave_type_id: {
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
      leave_type_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      is_paid: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: true,
      },
      goal_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        references: {
          model: 'employee_goals',
          key: 'goal_id',
        },
      },
      employee_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'employees', key: 'employee_id' },
      },
      title: DataTypes.STRING,
      start_date: DataTypes.DATEONLY,
      end_date: DataTypes.DATEONLY,
      status: DataTypes.STRING,
      weight: DataTypes.DECIMAL(3, 2),
      achieved_percentage: DataTypes.DECIMAL(5, 2),
    },
    {
      sequelize,
      modelName: 'EmployeeGoal',
      tableName: 'employee_goals',
      schema: 'public',
      timestamps: true,
      indexes: [],
    }
  );

  return EmployeeGoal;
};
