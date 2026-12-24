const { Model, DataTypes } = require('sequelize');

class UserUiPreference extends Model {
  // static associate(models) {}

  // Instance method
  getPreferenceValue(key) {
    return this.preference_value[key];
  }
}

module.exports = (sequelize) => {
  UserUiPreference.init(
    {
      preference_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Unique identifier for the UI preference',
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
      org_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'organizations',
          key: 'org_id',
        },
        comment: 'ID of the organization associated with this preference',
      },
      preference_type: {
        type: DataTypes.STRING(50),
        allowNull: false,
        comment: 'Type of UI preference',
      },
      preference_value: {
        type: DataTypes.JSONB,
        allowNull: false,
        comment: 'JSON value of the UI preference',
      },
    },
    {
      sequelize,
      modelName: 'UserUiPreference',
      tableName: 'user_ui_preferences',
      schema: 'public',
      timestamps: true,
      underscored: true,

      hooks: {
        beforeValidate: (preference) => {
          if (typeof preference.preference_value === 'string') {
            try {
              preference.preference_value = JSON.parse(preference.preference_value);
            } catch (e) {
              throw new Error('Invalid JSON for preference_value');
            }
          }
        },
      },

      instanceMethods: {
        toJSON() {
          return { ...this.get() };
        },
      },

      classMethods: {
        findByUserAndType(userId, preferenceType) {
          return this.findOne({
            where: {
              user_id: userId,
              preference_type: preferenceType,
            },
          });
        },
      },

      scopes: {
        // Add scopes if needed
      },

      indexes: [
        {
          name: 'user_ui_preferences_pkey',
          unique: true,
          fields: [{ name: 'preference_id' }],
        },
        {
          name: 'idx_user_ui_preferences_org_id',
          fields: [{ name: 'org_id' }],
        },
        {
          name: 'idx_user_ui_preferences_user_id',
          fields: [{ name: 'user_id' }],
        },
        {
          name: 'idx_user_ui_preferences_type',
          fields: [{ name: 'preference_type' }],
        },
      ],
    }
  );

  return UserUiPreference;
};
