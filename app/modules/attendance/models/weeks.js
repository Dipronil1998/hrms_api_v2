const { Model, DataTypes } = require('sequelize');

class Week extends Model {
  // static associate(models) {}

  // Instance method
  getDateRange(year) {
    const startDate = new Date(year, 0, 1 + (this.week_number - 1) * 7);
    const endDate = new Date(startDate);
    endDate.setDate(startDate.getDate() + 6);
    return { startDate, endDate };
  }
}

module.exports = (sequelize) => {
  Week.init(
    {
      week_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Unique identifier for the week',
      },
      week_number: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: 'Numeric representation of the week (1-52/53)',
      },
    },
    {
      sequelize,
      modelName: 'Week',
      tableName: 'weeks',
      schema: 'public',
      timestamps: false,
      underscored: true,

      hooks: {
        beforeValidate: (week) => {
          if (week.week_number < 1 || week.week_number > 53) {
            throw new Error('Week number must be between 1 and 53');
          }
        },
      },

      instanceMethods: {
        toJSON() {
          const values = { ...this.get() };
          const currentYear = new Date().getFullYear();
          values.dateRange = this.getDateRange(currentYear);
          return values;
        },
      },

      classMethods: {
        findByNumber(number) {
          return this.findOne({
            where: { week_number: number },
          });
        },
      },

      scopes: {
        orderByNumber: {
          order: [['week_number', 'ASC']],
        },
      },

      indexes: [
        {
          name: 'weeks_pkey',
          unique: true,
          fields: [{ name: 'week_id' }],
        },
        {
          name: 'weeks_number_idx',
          unique: true,
          fields: [{ name: 'week_number' }],
        },
      ],
    }
  );

  return Week;
};
