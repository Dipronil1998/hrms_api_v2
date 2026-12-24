const { Sequelize } = require('sequelize');

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable(
      'user_view_preferences',
      {
        preference_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          primaryKey: true,
          autoIncrement: true,
          comment: 'Unique identifier for the view preference',
        },
        user_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'users',
            key: 'user_id',
          },
          comment: 'ID of the user associated with this preference',
        },
        entity_type: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: 'Type of entity this view preference is for',
        },
        default_template_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'user_view_templates',
            key: 'template_id',
          },
          comment: 'ID of the default template for this view',
        },
        org_id: {
          type: Sequelize.INTEGER,
          allowNull: true,
          comment: 'ID of the organization associated with this preference',
        },
        view_config: {
          type: Sequelize.JSONB,
          allowNull: true,
          comment: 'JSON configuration for the view',
        },
        is_default: {
          type: Sequelize.BOOLEAN,
          allowNull: true,
          defaultValue: false,
          comment: 'Indicates if this is the default view for the user',
        },
        created_at: {
          type: Sequelize.DATE,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
          allowNull: false,
        },
        updated_at: {
          type: Sequelize.DATE,
          defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
          allowNull: false,
        },
      },
      {
        schema: 'public',
      }
    );

    await queryInterface.addIndex('user_view_preferences', ['org_id'], {
      name: 'idx_user_view_preferences_org_id',
    });

    await queryInterface.addIndex('user_view_preferences', ['user_id'], {
      name: 'idx_user_view_preferences_user_id',
    });

    await queryInterface.addIndex('user_view_preferences', ['entity_type'], {
      name: 'idx_user_view_preferences_entity_type',
    });
  },

  down: async ({ context: queryInterface }) => {
    await queryInterface.dropTable('user_view_preferences');
  },
};
