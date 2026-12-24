const { Model, DataTypes } = require('sequelize');

class OrgSubscriptions extends Model {
  // static associate(models) {}

  // Instance method to check if subscription is active
  isActive() {
    const today = new Date();
    return this.status === 'active' && (!this.end_date || this.end_date >= today);
  }
}

module.exports = (sequelize) => {
  OrgSubscriptions.init(
    {
      subscription_id: {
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
      plan_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'pricing_plans',
          key: 'plan_id',
        },
      },
      start_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        validate: {
          isDate: true,
          isNotFuture(value) {
            if (value > new Date()) {
              throw new Error('Start date cannot be in the future');
            }
          },
        },
      },
      end_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
        validate: {
          isDate: true,
          isAfterStartDate(value) {
            if (value && value <= this.start_date) {
              throw new Error('End date must be after start date');
            }
          },
        },
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive', 'pending'),
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'OrgSubscriptions',
      tableName: 'org_subscriptions',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'org_subscriptions_pkey',
          unique: true,
          fields: ['subscription_id'],
        },
      ],
    }
  );

  return OrgSubscriptions;
};
