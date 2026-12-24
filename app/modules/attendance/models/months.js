const { Model, DataTypes } = require('sequelize');

class Month extends Model {
  // static associate(models) {}

  // Instance method
  getFullName() {
    return `${this.month_name} (${this.month_short_name})`;
  }
}

module.exports = (sequelize) => {
  Month.init(
    {
      month_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Unique identifier for the month',
      },
      month_name: {
        type: DataTypes.STRING(20),
        allowNull: false,
        comment: 'Full name of the month',
      },
      month_short_name: {
        type: DataTypes.CHAR(3),
        allowNull: false,
        comment: 'Short name (abbreviation) of the month',
      },
      month_number: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: 'Numeric representation of the month (1-12)',
      },
    },
    {
      sequelize,
      modelName: 'Month',
      tableName: 'months',
      schema: 'public',
      timestamps: false,
      underscored: true,

      hooks: {
        beforeValidate: (month) => {
          month.month_short_name = month.month_short_name.toUpperCase();
        },
      },

      instanceMethods: {
        toJSON() {
          const values = { ...this.get() };
          values.fullName = this.getFullName();
          return values;
        },
      },

      classMethods: {
        findByNumber(number) {
          return this.findOne({
            where: { month_number: number },
          });
        },
      },

      scopes: {
        orderByNumber: {
          order: [['month_number', 'ASC']],
        },
      },

      indexes: [
        {
          name: 'months_pkey',
          unique: true,
          fields: [{ name: 'month_id' }],
        },
        {
          name: 'months_number_idx',
          unique: true,
          fields: [{ name: 'month_number' }],
        },
        {
          name: 'months_name_idx',
          unique: true,
          fields: [{ name: 'month_name' }],
        },
      ],
    }
  );

  return Month;
};
