const { Model, DataTypes, Op } = require('sequelize');

class Attendance extends Model {
  // static associate(models) {}

  // Instance method
  getDuration() {
    if (this.check_in && this.check_out) {
      return (this.check_out - this.check_in) / (1000 * 60 * 60); // Duration in hours
    }
    return null;
  }
}

module.exports = (sequelize) => {
  Attendance.init(
    {
      attendance_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Unique identifier for the attendance record',
      },
      employee_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'References the employee for this attendance record',
      },
      date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        comment: 'Date of the attendance record',
      },
      check_in: {
        type: DataTypes.DATE,
        allowNull: true,
        comment: 'Time when the employee checked in',
      },
      check_out: {
        type: DataTypes.DATE,
        allowNull: true,
        comment: 'Time when the employee checked out',
      },
      status: {
        type: DataTypes.ENUM('present', 'absent', 'half_day', 'on_leave'),
        allowNull: false,
        comment: 'Status of the attendance',
      },
    },
    {
      sequelize,
      modelName: 'Attendance',
      tableName: 'attendance',
      schema: 'public',
      timestamps: true,
      underscored: true,

      hooks: {
        beforeCreate: async (attendance) => {
          if (
            attendance.check_in &&
            attendance.check_out &&
            attendance.check_out <= attendance.check_in
          ) {
            throw new Error('Check-out time must be after check-in time');
          }
        },
      },

      instanceMethods: {
        toJSON() {
          const values = { ...this.get() };
          values.duration = this.getDuration();
          return values;
        },
      },

      classMethods: {
        findByDateRange(startDate, endDate) {
          return this.findAll({
            where: {
              date: {
                [Op.between]: [startDate, endDate],
              },
            },
          });
        },
      },

      scopes: {
        present: {
          where: { status: 'present' },
        },
        absent: {
          where: { status: 'absent' },
        },
        withEmployee: {
          include: [{ association: 'employee' }],
        },
      },

      indexes: [
        {
          name: 'attendance_pkey1',
          unique: true,
          fields: [{ name: 'attendance_id' }],
        },
        {
          name: 'attendance_employee_id_date_idx',
          unique: true,
          fields: [{ name: 'employee_id' }, { name: 'date' }],
        },
        {
          name: 'attendance_date_idx',
          fields: [{ name: 'date' }],
        },
      ],
    }
  );

  return Attendance;
};
