const { Model, DataTypes } = require('sequelize');

class BankHolidays extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  BankHolidays.init(
    {
      holiday_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      holiday_date: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      holiday_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      holiday_type: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'BankHolidays',
      tableName: 'bank_holidays',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'idx_bank_holidays_holiday_date',
          fields: [{ name: 'holiday_date' }],
        },
      ],
    }
  );

  return BankHolidays;
};
