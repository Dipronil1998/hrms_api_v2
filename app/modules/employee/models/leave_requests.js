const { Model, DataTypes } = require('sequelize');

class LeaveRequests extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  LeaveRequests.init(
    {
      request_id: {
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
      leave_type_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'leave_types',
          key: 'leave_type_id',
        },
      },
      start_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      end_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      reason: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM('present', 'absent', 'half_day', 'on_leave'),
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'LeaveRequests',
      tableName: 'leave_requests',
      schema: 'public',
      hasTrigger: true,
      timestamps: true,
      indexes: [
        {
          name: 'idx_leave_requests_employee_dates',
          fields: [{ name: 'employee_id' }, { name: 'start_date' }, { name: 'end_date' }],
        },
        {
          name: 'idx_leave_requests_employee_id_status',
          fields: [{ name: 'employee_id' }, { name: 'status' }],
        },
        {
          name: 'leave_requests_pkey',
          unique: true,
          fields: [{ name: 'request_id' }],
        },
      ],
    }
  );

  return LeaveRequests;
};
