const { Model, DataTypes, Sequelize } = require('sequelize');

class GeneratedReports extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  GeneratedReports.init(
    {
      report_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      agent_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'agents',
          key: 'agent_id',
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
      template_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'report_templates',
          key: 'template_id',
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
      modelName: 'GeneratedReports',
      tableName: 'generated_reports',
      schema: 'public',
      timestamps: false,
      indexes: [
        {
          name: 'generated_reports_pkey',
          unique: true,
          fields: ['report_id'],
        },
      ],
    }
  );

  return GeneratedReports;
};
