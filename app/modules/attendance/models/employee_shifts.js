const { Model, DataTypes, Op } = require('sequelize');

class EmployeeShift extends Model {
  // static associate(models) {}

  // Instance method
  isActive() {
    const today = new Date();
    return this.start_date <= today && (!this.end_date || this.end_date >= today);
  }
}

module.exports = (sequelize) => {
  EmployeeShift.init(
    {
      employee_shift_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Unique identifier for the employee shift',
      },
      employee_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'employees',
          key: 'employee_id',
        },
        comment: 'References the employee for this shift',
      },
      shift_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'shifts',
          key: 'shift_id',
        },
        comment: 'References the shift assigned to the employee',
      },
      start_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        comment: 'Start date of the shift assignment',
      },
      end_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
        comment: 'End date of the shift assignment (if applicable)',
      },
    },
    {
      sequelize,
      modelName: 'EmployeeShift',
      tableName: 'employee_shifts',
      schema: 'public',
      timestamps: true,
      underscored: true,

      hooks: {
        beforeCreate: async (employeeShift) => {
          if (employeeShift.end_date && employeeShift.end_date < employeeShift.start_date) {
            throw new Error('End date must be after start date');
          }
        },
      },

      instanceMethods: {
        toJSON() {
          const values = { ...this.get() };
          values.isActive = this.isActive();
          return values;
        },
      },

      classMethods: {
        findActiveShifts() {
          const today = new Date();
          return this.findAll({
            where: {
              start_date: { [Op.lte]: today },
              [Op.or]: [{ end_date: null }, { end_date: { [Op.gte]: today } }],
            },
          });
        },
      },

      scopes: {
        active: {
          where: {
            start_date: { [Op.lte]: sequelize.fn('CURRENT_DATE') },
            [Op.or]: [{ end_date: null }, { end_date: { [Op.gte]: sequelize.fn('CURRENT_DATE') } }],
          },
        },
        withEmployee: {
          include: [{ association: 'employee' }],
        },
        withShift: {
          include: [{ association: 'shift' }],
        },
      },

      indexes: [
        {
          name: 'employee_shifts_pkey',
          unique: true,
          fields: [{ name: 'employee_shift_id' }],
        },
        {
          name: 'employee_shifts_employee_id_idx',
          fields: [{ name: 'employee_id' }],
        },
        {
          name: 'employee_shifts_shift_id_idx',
          fields: [{ name: 'shift_id' }],
        },
        {
          name: 'employee_shifts_date_range_idx',
          fields: [{ name: 'start_date' }, { name: 'end_date' }],
        },
      ],
    }
  );

  return EmployeeShift;
};
