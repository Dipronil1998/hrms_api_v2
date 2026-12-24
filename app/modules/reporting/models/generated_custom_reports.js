const { Model, DataTypes, Sequelize } = require('sequelize');

class GeneratedCustomReports extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  GeneratedCustomReports.init(
    {
      report_id: {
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
      template_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'custom_report_templates',
          key: 'template_id',
        },
      },
      generated_by: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'users',
          key: 'user_id',
        },
      },
      report_data: {
        type: DataTypes.JSONB,
        allowNull: true,
        validate: {
          isValidJSON(value) {
            if (value) {
              try {
                JSON.parse(JSON.stringify(value));
              } catch (e) {
                throw new Error('Invalid JSON format for report_data');
              }
            }
          },
        },
      },
      generated_at: {
        type: DataTypes.DATE,
        allowNull: true,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    },
    {
      sequelize,
      modelName: 'GeneratedCustomReports',
      tableName: 'generated_custom_reports',
      schema: 'public',
      timestamps: false,
      indexes: [
        {
          name: 'generated_custom_reports_pkey',
          unique: true,
          fields: ['report_id'],
        },
        {
          name: 'idx_generated_custom_reports_org_id',
          fields: ['org_id'],
        },
      ],
    }
  );

  return GeneratedCustomReports;
};
