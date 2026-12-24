const { Model, DataTypes } = require('sequelize');

class EmployeeSalaryStructure extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  EmployeeSalaryStructure.init(
    {
      structure_id: {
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
      component_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'salary_components',
          key: 'component_id',
        },
      },
      amount: {
        type: DataTypes.DECIMAL,
        allowNull: false,
        validate: {
          isDecimal: true,
          min: 0,
        },
      },
      effective_from: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        validate: {
          isDate: true,
        },
      },
      effective_to: {
        type: DataTypes.DATEONLY,
        allowNull: true,
        validate: {
          isDate: true,
          isAfterEffectiveFrom(value) {
            if (value && value <= this.effective_from) {
              throw new Error('Effective to date must be after effective from date');
            }
          },
        },
      },
    },
    {
      sequelize,
      modelName: 'EmployeeSalaryStructure',
      tableName: 'employee_salary_structure',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'employee_salary_structure_pkey',
          unique: true,
          fields: ['structure_id'],
        },
        {
          name: 'idx_employee_salary_structure_employee_dates',
          fields: ['employee_id', 'effective_from', 'effective_to'],
        },
      ],
    }
  );

  return EmployeeSalaryStructure;
};
