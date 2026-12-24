const { Model, DataTypes } = require('sequelize');

class UserActiveView extends Model {
  // static associate(models) {}
}

module.exports = (sequelize) => {
  UserActiveView.init(
    {
      active_view_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Unique identifier for the active view',
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'users',
          key: 'user_id',
        },
        comment: 'ID of the user associated with this active view',
      },
      org_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'organizations',
          key: 'org_id',
        },
        comment: 'ID of the organization associated with this active view',
      },
      entity_type: {
        type: DataTypes.STRING(50),
        allowNull: false,
        comment: 'Type of entity this view is for',
      },
      template_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'user_view_templates',
          key: 'template_id',
        },
        comment: 'ID of the template used for this view',
      },
    },
    {
      sequelize,
      modelName: 'UserActiveView',
      tableName: 'user_active_views',
      schema: 'public',
      timestamps: true,
      underscored: true,

      hooks: {
        // Add hooks if needed
      },

      instanceMethods: {
        // Add instance methods if needed
      },

      classMethods: {
        findByUserAndEntity(userId, entityType) {
          return this.findOne({
            where: {
              user_id: userId,
              entity_type: entityType,
            },
          });
        },
      },

      scopes: {
        withTemplate: {
          include: [{ association: 'template' }],
        },
      },

      indexes: [
        {
          name: 'user_active_views_pkey',
          unique: true,
          fields: [{ name: 'active_view_id' }],
        },
        {
          name: 'idx_user_active_views_org_id',
          fields: [{ name: 'org_id' }],
        },
        {
          name: 'idx_user_active_views_user_id',
          fields: [{ name: 'user_id' }],
        },
        {
          name: 'idx_user_active_views_entity_type',
          fields: [{ name: 'entity_type' }],
        },
      ],
    }
  );

  return UserActiveView;
};
