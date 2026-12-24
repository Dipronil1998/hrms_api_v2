const { Model, DataTypes } = require('sequelize');

class ExpenseClaimDetails extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  ExpenseClaimDetails.init(
    {
      detail_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      claim_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'expense_claims',
          key: 'claim_id',
        },
      },
      expense_type: {
        type: DataTypes.STRING(50),
        allowNull: false,
        validate: {
          notEmpty: true,
          len: [2, 50],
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
      expense_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        validate: {
          isDate: true,
          isNotFuture(value) {
            if (value > new Date()) {
              throw new Error('Expense date cannot be in the future');
            }
          },
        },
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'ExpenseClaimDetails',
      tableName: 'expense_claim_details',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'expense_claim_details_pkey',
          unique: true,
          fields: ['detail_id'],
        },
      ],
    }
  );

  return ExpenseClaimDetails;
};
