const { Model, DataTypes } = require('sequelize');

class UiComponents extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  UiComponents.init(
    {
      component_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      component_type: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      component_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      is_system: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
    },
    {
      sequelize,
      modelName: 'UiComponents',
      tableName: 'ui_components',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'ui_components_pkey',
          unique: true,
          fields: [{ name: 'component_id' }],
        },
      ],
    }
  );

  return UiComponents;
};
