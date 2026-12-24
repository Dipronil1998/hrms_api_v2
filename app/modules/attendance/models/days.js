const { Model, DataTypes } = require('sequelize');

class Day extends Model {
  // static associate(models) {}

  // Instance method
  getFullName() {
    return `${this.day_name} (${this.day_short_name})`;
  }
}

module.exports = (sequelize) => {
  Day.init(
    {
      day_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Unique identifier for the day',
      },
      day_name: {
        type: DataTypes.STRING(20),
        allowNull: false,
        comment: 'Full name of the day',
      },
      day_short_name: {
        type: DataTypes.CHAR(3),
        allowNull: false,
        comment: 'Short name (abbreviation) of the day',
      },
      is_weekday: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        comment: 'Indicates if the day is a weekday',
      },
    },
    {
      sequelize,
      modelName: 'Day',
      tableName: 'days',
      schema: 'public',
      timestamps: false,
      underscored: true,

      hooks: {
        beforeValidate: (day) => {
          day.day_short_name = day.day_short_name.toUpperCase();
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
        findWeekdays() {
          return this.findAll({
            where: { is_weekday: true },
          });
        },
      },

      scopes: {
        weekdays: {
          where: { is_weekday: true },
        },
        weekends: {
          where: { is_weekday: false },
        },
      },

      indexes: [
        {
          name: 'days_pkey',
          unique: true,
          fields: [{ name: 'day_id' }],
        },
        {
          name: 'days_name_idx',
          unique: true,
          fields: [{ name: 'day_name' }],
        },
        {
          name: 'days_short_name_idx',
          unique: true,
          fields: [{ name: 'day_short_name' }],
        },
      ],
    }
  );

  return Day;
};
