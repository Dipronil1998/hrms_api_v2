const { Model, DataTypes } = require('sequelize');

class Payroll extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  Payroll.init(
    {
      payroll_id: {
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
      month: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          min: 1,
          max: 12,
        },
      },
      year: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          min: 2000,
          max: 9999,
        },
      },
      start_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        validate: {
          isDate: true,
        },
      },
      end_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        validate: {
          isDate: true,
          isAfterStartDate(value) {
            if (value <= this.start_date) {
              throw new Error('End date must be after start date');
            }
          },
        },
      },
      status: {
        type: DataTypes.ENUM('draft', 'processed', 'approved', 'paid'),
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'Payroll',
      tableName: 'payroll',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'payroll_pkey',
          unique: true,
          fields: ['payroll_id'],
        },
      ],
    }
  );

  return Payroll;
};
