const { Model, DataTypes } = require('sequelize');

class CustomFieldValues extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  CustomFieldValues.init(
    {
      value_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      field_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'custom_fields',
          key: 'field_id',
        },
      },
      entity_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      field_value: {
        type: DataTypes.JSONB,
        allowNull: true,
        validate: {
          isValidJSON(value) {
            try {
              JSON.parse(JSON.stringify(value));
            } catch (e) {
              throw new Error('Invalid JSON format for field_value');
            }
          },
        },
      },
    },
    {
      sequelize,
      modelName: 'CustomFieldValues',
      tableName: 'custom_field_values',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'custom_field_values_pkey',
          unique: true,
          fields: ['value_id'],
        },
        {
          name: 'idx_custom_field_values_entity_id',
          fields: ['entity_id'],
        },
        {
          name: 'idx_custom_field_values_field_id',
          fields: ['field_id'],
        },
        {
          name: 'idx_custom_field_values_field_value',
          fields: ['field_value'],
        },
      ],
    }
  );

  return CustomFieldValues;
};
