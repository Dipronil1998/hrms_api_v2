const { Model, DataTypes } = require('sequelize');

class CustomReportTemplates extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  CustomReportTemplates.init(
    {
      template_id: {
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
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      report_type: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      columns: {
        type: DataTypes.JSONB,
        allowNull: false,
      },
      filters: {
        type: DataTypes.JSONB,
        allowNull: true,
      },
      sort_order: {
        type: DataTypes.JSONB,
        allowNull: true,
      },
      grouping: {
        type: DataTypes.JSONB,
        allowNull: true,
      },
      chart_config: {
        type: DataTypes.JSONB,
        allowNull: true,
      },
      created_by: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'users',
          key: 'user_id',
        },
      },
    },
    {
      sequelize,
      modelName: 'CustomReportTemplates',
      tableName: 'custom_report_templates',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'custom_report_templates_pkey',
          unique: true,
          fields: [{ name: 'template_id' }],
        },
        {
          name: 'idx_custom_report_templates_org_id',
          fields: [{ name: 'org_id' }],
        },
      ],
    }
  );

  return CustomReportTemplates;
};
