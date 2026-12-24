const { Model, DataTypes } = require('sequelize');

class PricingPlans extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  PricingPlans.init(
    {
      plan_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      plan_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
        validate: {
          notEmpty: true,
          len: [1, 50],
        },
      },
      price_per_employee: {
        type: DataTypes.DECIMAL,
        allowNull: false,
        validate: {
          isDecimal: true,
          min: 0,
        },
      },
      features: {
        type: DataTypes.JSONB,
        allowNull: true,
        validate: {
          isValidJSON(value) {
            if (value) {
              try {
                JSON.parse(JSON.stringify(value));
              } catch (e) {
                throw new Error('Invalid JSON format for features');
              }
            }
          },
        },
      },
    },
    {
      sequelize,
      modelName: 'PricingPlans',
      tableName: 'pricing_plans',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'pricing_plans_pkey',
          unique: true,
          fields: ['plan_id'],
        },
      ],
    }
  );

  return PricingPlans;
};
