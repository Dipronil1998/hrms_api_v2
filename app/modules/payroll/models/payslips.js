const { Model, DataTypes } = require('sequelize');

class Payslips extends Model {
  // static associate(models) {}

  // Instance method to calculate net salary
  calculateNetSalary() {
    return this.gross_salary - this.total_deductions;
  }
}

module.exports = (sequelize) => {
  Payslips.init(
    {
      payslip_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      payroll_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'payroll',
          key: 'payroll_id',
        },
      },
      employee_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'employees',
          key: 'employee_id',
        },
      },
      gross_salary: {
        type: DataTypes.DECIMAL,
        allowNull: false,
        validate: {
          isDecimal: true,
          min: 0,
        },
      },
      total_deductions: {
        type: DataTypes.DECIMAL,
        allowNull: false,
        validate: {
          isDecimal: true,
          min: 0,
        },
      },
      net_salary: {
        type: DataTypes.DECIMAL,
        allowNull: false,
        validate: {
          isDecimal: true,
          min: 0,
          isEqualToCalculated(value) {
            if (value !== this.calculateNetSalary()) {
              throw new Error('Net salary does not match calculated value');
            }
          },
        },
      },
    },
    {
      sequelize,
      modelName: 'Payslips',
      tableName: 'payslips',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'idx_payslips_payroll_id_employee_id',
          fields: ['payroll_id', 'employee_id'],
        },
        {
          name: 'payslips_pkey',
          unique: true,
          fields: ['payslip_id'],
        },
      ],
    }
  );

  return Payslips;
};
