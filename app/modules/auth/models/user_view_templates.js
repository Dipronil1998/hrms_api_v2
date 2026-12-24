const { Model, DataTypes } = require('sequelize');

class UserViewTemplate extends Model {
  // static associate(models) {}

  // Instance method
  getViewConfigValue(key) {
    return this.view_config[key];
  }
}

module.exports = (sequelize) => {
  UserViewTemplate.init(
    {
      template_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Unique identifier for the view template',
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'users',
          key: 'user_id',
        },
        comment: 'ID of the user associated with this template',
      },
      org_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'organizations',
          key: 'org_id',
        },
        comment: 'ID of the organization associated with this template',
      },
      entity_type: {
        type: DataTypes.STRING(50),
        allowNull: false,
        comment: 'Type of entity this template is for',
      },
      template_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        comment: 'Name of the template',
      },
      view_config: {
        type: DataTypes.JSONB,
        allowNull: false,
        comment: 'JSON configuration for the view template',
      },
      is_default: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
        comment: 'Indicates if this is the default template for the user',
      },
      is_system_default: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
        comment: 'Indicates if this is a system default template',
      },
    },
    {
      sequelize,
      modelName: 'UserViewTemplate',
      tableName: 'user_view_templates',
      schema: 'public',
      timestamps: true,
      underscored: true,

      hooks: {
        beforeValidate: (template) => {
          if (typeof template.view_config === 'string') {
            try {
              template.view_config = JSON.parse(template.view_config);
            } catch (e) {
              throw new Error('Invalid JSON for view_config');
            }
          }
        },
      },

      instanceMethods: {
        toJSON() {
          const values = { ...this.get() };
          return values;
        },
      },

      classMethods: {
        findByUserAndEntityType(userId, entityType) {
          return this.findAll({
            where: {
              user_id: userId,
              entity_type: entityType,
            },
          });
        },
      },

      scopes: {
        defaultTemplates: {
          where: { is_default: true },
        },
        systemDefaultTemplates: {
          where: { is_system_default: true },
        },
      },

      indexes: [
        {
          name: 'user_view_templates_pkey',
          unique: true,
          fields: [{ name: 'template_id' }],
        },
        {
          name: 'idx_user_view_templates_org_id',
          fields: [{ name: 'org_id' }],
        },
        {
          name: 'idx_user_view_templates_user_id',
          fields: [{ name: 'user_id' }],
        },
        {
          name: 'idx_user_view_templates_entity_type',
          fields: [{ name: 'entity_type' }],
        },
      ],
    }
  );

  return UserViewTemplate;
};
