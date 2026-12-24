const { Model, DataTypes } = require('sequelize');

class FinancialYears extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  FinancialYears.init(
    {
      fy_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      fy_start_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        validate: {
          isDate: true,
        },
      },
      fy_end_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        validate: {
          isDate: true,
          isAfterStartDate(value) {
            if (value <= this.fy_start_date) {
              throw new Error('End date must be after start date');
            }
          },
        },
      },
      fy_code: {
        type: DataTypes.STRING(7),
        allowNull: false,
        validate: {
          len: [7, 7],
          is: /^\d{4}-\d{2}$/,
        },
      },
    },
    {
      sequelize,
      modelName: 'FinancialYears',
      tableName: 'financial_years',
      schema: 'public',
      timestamps: false,
      indexes: [
        {
          name: 'financial_years_pkey',
          unique: true,
          fields: ['fy_id'],
        },
      ],
    }
  );

  return FinancialYears;
};
