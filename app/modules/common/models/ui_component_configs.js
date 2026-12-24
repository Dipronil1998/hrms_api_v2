const { Model, DataTypes } = require('sequelize');

class UiComponentConfigs extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  UiComponentConfigs.init(
    {
      config_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      component_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'ui_components',
          key: 'component_id',
        },
      },
      org_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'organizations',
          key: 'org_id',
        },
      },
      config_data: {
        type: DataTypes.JSONB,
        allowNull: false,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: true,
      },
    },
    {
      sequelize,
      modelName: 'UiComponentConfigs',
      tableName: 'ui_component_configs',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'ui_component_configs_pkey',
          unique: true,
          fields: [{ name: 'config_id' }],
        },
        {
          name: 'idx_ui_component_configs_org_id',
          fields: [{ name: 'org_id' }],
        },
      ],
    }
  );

  return UiComponentConfigs;
};
