const { Model, DataTypes } = require('sequelize');

class ReportTemplates extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  ReportTemplates.init(
    {
      template_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notEmpty: true,
          len: [1, 100],
        },
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      template_data: {
        type: DataTypes.JSONB,
        allowNull: true,
        validate: {
          isValidJSON(value) {
            if (value) {
              try {
                JSON.parse(JSON.stringify(value));
              } catch (e) {
                throw new Error('Invalid JSON format for template_data');
              }
            }
          },
        },
      },
    },
    {
      sequelize,
      modelName: 'ReportTemplates',
      tableName: 'report_templates',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'report_templates_pkey',
          unique: true,
          fields: ['template_id'],
        },
      ],
    }
  );

  return ReportTemplates;
};
