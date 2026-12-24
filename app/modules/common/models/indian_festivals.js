const { Model, DataTypes } = require('sequelize');

class IndianFestivals extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  IndianFestivals.init(
    {
      festival_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      festival_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      is_national_holiday: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      typical_month: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'months',
          key: 'month_id',
        },
      },
    },
    {
      sequelize,
      modelName: 'IndianFestivals',
      tableName: 'indian_festivals',
      schema: 'public',
      timestamps: false,
      indexes: [
        {
          name: 'indian_festivals_pkey',
          unique: true,
          fields: [{ name: 'festival_id' }],
        },
        {
          name: 'idx_indian_festivals_is_national_holiday',
          fields: [{ name: 'is_national_holiday' }],
        },
      ],
    }
  );

  return IndianFestivals;
};
