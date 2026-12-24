const { Model, DataTypes } = require('sequelize');

class SystemDefaultData extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  SystemDefaultData.init(
    {
      config_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      config_type: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      entity_type: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      config_key: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      config_value: {
        type: DataTypes.JSONB,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: true,
      },
    },
    {
      sequelize,
      modelName: 'SystemDefaultData',
      tableName: 'system_default_data',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'system_default_data_pkey',
          unique: true,
          fields: [{ name: 'config_id' }],
        },
        {
          name: 'idx_system_default_datas',
          unique: true,
          fields: [{ name: 'config_type' }, { name: 'entity_type' }, { name: 'config_key' }],
        },
      ],
    }
  );

  return SystemDefaultData;
};
