const { Model, DataTypes } = require('sequelize');

class CustomFields extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  CustomFields.init(
    {
      field_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      org_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'organizations',
          key: 'org_id',
        },
      },
      field_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      field_type: {
        type: DataTypes.ENUM('text', 'number', 'date', 'dropdown', 'checkbox'),
        allowNull: false,
      },
      entity_type: {
        type: DataTypes.ENUM('employee', 'organization', 'payroll'),
        allowNull: false,
      },
      is_required: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      field_config: {
        type: DataTypes.JSONB,
        allowNull: true,
      },
      is_visible: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      display_order: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      is_default: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
    },
    {
      sequelize,
      modelName: 'CustomFields',
      tableName: 'custom_fields',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'custom_fields_pkey',
          unique: true,
          fields: [{ name: 'field_id' }],
        },
        {
          name: 'idx_custom_fields_org_id',
          fields: [{ name: 'org_id' }],
        },
      ],
    }
  );

  return CustomFields;
};
