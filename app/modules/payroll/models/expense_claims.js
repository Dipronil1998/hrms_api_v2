const { Model, DataTypes } = require('sequelize');

class ExpenseClaims extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  ExpenseClaims.init(
    {
      claim_id: {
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
      travel_request_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'reimbursement',
          key: 'request_id',
        },
      },
      claim_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        validate: {
          isDate: true,
          isNotFuture(value) {
            if (value > new Date()) {
              throw new Error('Claim date cannot be in the future');
            }
          },
        },
      },
      total_amount: {
        type: DataTypes.DECIMAL,
        allowNull: false,
        validate: {
          isDecimal: true,
          min: 0,
        },
      },
      status: {
        type: DataTypes.ENUM('pending', 'approved', 'rejected', 'paid'),
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'ExpenseClaims',
      tableName: 'expense_claims',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'expense_claims_pkey',
          unique: true,
          fields: ['claim_id'],
        },
      ],
    }
  );

  return ExpenseClaims;
};
