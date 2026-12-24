const { Model, DataTypes } = require('sequelize');

class ComplianceSettings extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  ComplianceSettings.init(
    {
      setting_id: {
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
      compliance_type: {
        type: DataTypes.ENUM('EPF', 'ESI', 'PT', 'LWF', 'TDS'),
        allowNull: false,
      },
      is_applicable: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      registration_number: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      effective_from: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      additional_info: {
        type: DataTypes.JSONB,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'ComplianceSettings',
      tableName: 'compliance_settings',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'compliance_settings_pkey',
          unique: true,
          fields: [{ name: 'setting_id' }],
        },
      ],
    }
  );

  return ComplianceSettings;
};
