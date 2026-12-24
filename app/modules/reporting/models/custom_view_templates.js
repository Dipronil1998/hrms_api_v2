const { Model, DataTypes } = require('sequelize');

class CustomViewTemplates extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  CustomViewTemplates.init(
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
        validate: {
          notEmpty: true,
          len: [1, 100],
        },
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      entity_type: {
        type: DataTypes.STRING(50),
        allowNull: false,
        validate: {
          notEmpty: true,
          len: [1, 50],
        },
      },
      config_data: {
        type: DataTypes.JSONB,
        allowNull: false,
        validate: {
          isValidJSON(value) {
            try {
              JSON.parse(JSON.stringify(value));
            } catch (e) {
              throw new Error('Invalid JSON format for config_data');
            }
          },
        },
      },
      filters: {
        type: DataTypes.JSONB,
        allowNull: true,
        validate: {
          isValidJSON(value) {
            if (value) {
              try {
                JSON.parse(JSON.stringify(value));
              } catch (e) {
                throw new Error('Invalid JSON format for filters');
              }
            }
          },
        },
      },
      sort_order: {
        type: DataTypes.JSONB,
        allowNull: true,
        validate: {
          isValidJSON(value) {
            if (value) {
              try {
                JSON.parse(JSON.stringify(value));
              } catch (e) {
                throw new Error('Invalid JSON format for sort_order');
              }
            }
          },
        },
      },
      is_default: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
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
      modelName: 'CustomViewTemplates',
      tableName: 'custom_view_templates',
      schema: 'public',
      timestamps: true,
      indexes: [
        {
          name: 'custom_view_templates_pkey',
          unique: true,
          fields: ['template_id'],
        },
        {
          name: 'idx_custom_view_templates_org_id',
          fields: ['org_id'],
        },
      ],
    }
  );

  return CustomViewTemplates;
};
