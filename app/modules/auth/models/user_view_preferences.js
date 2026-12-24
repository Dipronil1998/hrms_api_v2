const { Model, DataTypes } = require('sequelize');

class UserViewPreference extends Model {
  // static associate(models) {}

  // Instance method
  getViewConfigValue(key) {
    return this.view_config[key];
  }
}

module.exports = (sequelize) => {
  UserViewPreference.init(
    {
      preference_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Unique identifier for the view preference',
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'users',
          key: 'user_id',
        },
        comment: 'ID of the user associated with this preference',
      },
      entity_type: {
        type: DataTypes.STRING(50),
        allowNull: false,
        comment: 'Type of entity this view preference is for',
      },
      default_template_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'custom_view_templates',
          key: 'template_id',
        },
        comment: 'ID of the default template for this view',
      },
      org_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'ID of the organization associated with this preference',
      },
      view_config: {
        type: DataTypes.JSONB,
        allowNull: true,
        comment: 'JSON configuration for the view',
      },
      is_default: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        comment: 'Indicates if this is the default view for the user',
      },
    },
    {
      sequelize,
      modelName: 'UserViewPreference',
      tableName: 'user_view_preferences',
      schema: 'public',
      timestamps: true,
      underscored: true,

      hooks: {
        beforeValidate: (preference) => {
          if (typeof preference.view_config === 'string') {
            try {
              preference.view_config = JSON.parse(preference.view_config);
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
          return this.findOne({
            where: {
              user_id: userId,
              entity_type: entityType,
            },
          });
        },
      },

      scopes: {
        defaultViews: {
          where: { is_default: true },
        },
        withDefaultTemplate: {
          include: [{ association: 'defaultTemplate' }],
        },
      },

      indexes: [
        {
          name: 'user_view_preferences_pkey',
          unique: true,
          fields: [{ name: 'preference_id' }],
        },
        {
          name: 'idx_user_view_preferences_org_id',
          fields: [{ name: 'org_id' }],
        },
        {
          name: 'idx_user_view_preferences_user_id',
          fields: [{ name: 'user_id' }],
        },
        {
          name: 'idx_user_view_preferences_entity_type',
          fields: [{ name: 'entity_type' }],
        },
      ],
    }
  );

  return UserViewPreference;
};
