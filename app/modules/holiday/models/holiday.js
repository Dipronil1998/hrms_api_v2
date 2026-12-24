const { Model, DataTypes } = require('sequelize');

class BankHoliday extends Model {}

module.exports = (sequelize) => {
  BankHoliday.init(
    {
      holiday_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        // comment: 'Unique identifier for the designation',
      },
      org_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        // comment: 'org_id for designation',
      },
      holiday_date: {
        type: DataTypes.DATE,
        allowNull: true,
        // comment: 'org_id for designation',
      },
      holiday_name: {
        type: DataTypes.STRING,
        allowNull: true,
        // comment: 'org_id for designation',
      },
      holiday_type: {
        type: DataTypes.STRING,
        allowNull: true,
        // comment: 'org_id for designation',
      },
    },
    {
      sequelize,
      modelName: 'BankHoliday',
      tableName: 'bank_holidays',
      schema: 'public',
      timestamps: true,
      underscored: true,
    }
  );

  return BankHoliday;
};
