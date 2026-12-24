const { Model, DataTypes } = require('sequelize');

class LeaveBalances extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  LeaveBalances.init(
    {
      balance_id: {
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
      year: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      total_leaves: {
        type: DataTypes.DECIMAL,
        allowNull: false,
      },
      used_leaves: {
        type: DataTypes.DECIMAL,
        allowNull: true,
        defaultValue: 0,
      },
    },
    {
      sequelize,
      modelName: 'LeaveBalances',
      tableName: 'leave_balances',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'leave_balances_pkey',
          unique: true,
          fields: [{ name: 'balance_id' }],
        },
      ],
    }
  );

  return LeaveBalances;
};
