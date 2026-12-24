const { Model, DataTypes } = require('sequelize');

class IndianTimeZones extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  IndianTimeZones.init(
    {
      zone_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      zone_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      utc_offset: {
        type: DataTypes.STRING(6),
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'IndianTimeZones',
      tableName: 'indian_time_zones',
      schema: 'public',
      timestamps: false,
      indexes: [
        {
          name: 'indian_time_zones_pkey',
          unique: true,
          fields: [{ name: 'zone_id' }],
        },
      ],
    }
  );

  return IndianTimeZones;
};
