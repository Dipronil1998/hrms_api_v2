const { Model, DataTypes } = require('sequelize');

class SystemDefaultConfigs extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  SystemDefaultConfigs.init(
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
      config_data: {
        type: DataTypes.JSONB,
        allowNull: false,
      },
      version: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: true,
      },
    },
    {
      sequelize,
      modelName: 'SystemDefaultConfigs',
      tableName: 'system_default_configs',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'system_default_configs_pkey',
          unique: true,
          fields: [{ name: 'config_id' }],
        },
        {
          name: 'idx_system_default_configs_type',
          fields: [{ name: 'config_type' }, { name: 'entity_type' }],
        },
      ],
    }
  );

  return SystemDefaultConfigs;
};
