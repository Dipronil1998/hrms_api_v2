const { Model, DataTypes } = require('sequelize');

class Timesheet extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  Timesheet.init(
    {
      timesheet_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      employee_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'employees', key: 'employee_id' },
      },
      date: DataTypes.DATEONLY,
      start_time: DataTypes.DATE,
      end_time: DataTypes.DATE,
      hours_worked: DataTypes.DECIMAL(4, 2),
      description: DataTypes.TEXT,
    },
    {
      sequelize,
      modelName: 'Timesheet',
      tableName: 'timesheets',
      schema: 'public',
      timestamps: true,
      indexes: [],
    }
  );
  return Timesheet;
};
